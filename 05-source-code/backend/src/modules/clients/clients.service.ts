// Implements: US-005, BRL-009, BRL-010 | API-014…API-018
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/auth.decorators';
import { conflict, notFound } from '../../common/errors';
import { orderBy, paging } from '../../common/paging';
import { ClientInput, ClientListQuery } from './clients.dto';

type Row = Prisma.clientGetPayload<{ include: { _count: { select: { project: true } } } }>;
const inc = { _count: { select: { project: true } } } as const;

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}
  dto(c: Row) { return { id: c.id, name: c.name, contactPerson: c.contact_person, contactEmail: c.contact_email, phone: c.phone, status: c.status, projectCount: c._count.project }; }

  async list(q: ClientListQuery, user: AuthUser) {
    const p = paging(q);
    const status = user.role === 'ADMIN' ? q.status : 'ACTIVE'; // PM: Active clients only, for the project form (BRL-010)
    const where: Prisma.clientWhereInput = { ...(q.q ? { name: { contains: q.q, mode: 'insensitive' } } : {}), ...(status ? { status } : {}) };
    const sort = orderBy(q.sort, { name: (d) => ({ name: d }), contactPerson: (d) => ({ contact_person: d }), status: (d) => ({ status: d }) }, [{ name: 'asc' }]);
    const [items, total] = await this.prisma.$transaction([this.prisma.client.findMany({ where, include: inc, orderBy: sort as any, skip: p.skip, take: p.take }), this.prisma.client.count({ where })]);
    return { items: items.map((c) => this.dto(c)), page: p.page, pageSize: p.pageSize, total };
  }
  async get(id: string) { const c = await this.prisma.client.findUnique({ where: { id }, include: inc }); if (!c) throw notFound(); return this.dto(c); }
  async create(b: ClientInput, by: AuthUser) {
    const c = await this.prisma.client.create({ include: inc, data: { name: b.name.trim(), contact_person: b.contactPerson.trim(), contact_email: b.contactEmail.trim(), phone: b.phone || null, status: b.status ?? 'ACTIVE', created_by: by.id, updated_by: by.id } });
    return this.dto(c);
  }
  async update(id: string, b: ClientInput, by: AuthUser) {
    await this.get(id);
    const c = await this.prisma.client.update({ where: { id }, include: inc, data: { name: b.name.trim(), contact_person: b.contactPerson.trim(), contact_email: b.contactEmail.trim(), phone: b.phone || null, status: b.status, updated_by: by.id, updated_at: new Date() } });
    return this.dto(c);
  }
  async remove(id: string) {
    const c = await this.get(id);
    if (c.projectCount > 0) throw conflict('BRL-009', 'MSG-016'); // BRL-009
    await this.prisma.client.delete({ where: { id } });
  }
}
