import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';
import { MembersService } from './members.service';
@Module({ controllers: [ProjectsController], providers: [ProjectsService, MembersService], exports: [ProjectsService] })
export class ProjectsModule {}
