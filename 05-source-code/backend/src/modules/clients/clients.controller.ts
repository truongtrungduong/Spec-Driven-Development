// Implements: US-005, US-006 (client options) | API-014…API-018
import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser, Roles } from '../../common/auth.decorators';
import { ClientsService } from './clients.service';
import { ClientInput, ClientListQuery } from './clients.dto';

@ApiTags('EP-02 Client management')
@ApiBearerAuth()
@Controller('clients')
export class ClientsController {
  constructor(private clients: ClientsService) {}
  @Get() @Roles('ADMIN', 'PROJECT_MANAGER') @ApiOperation({ operationId: 'listClients', description: 'x-spec-id: API-014 · US-005, US-006' })
  list(@Query() q: ClientListQuery, @CurrentUser() u: AuthUser) { return this.clients.list(q, u); }
  @Post() @Roles('ADMIN') @ApiOperation({ operationId: 'createClient', description: 'x-spec-id: API-015 · US-005' })
  create(@Body() b: ClientInput, @CurrentUser() u: AuthUser) { return this.clients.create(b, u); }
  @Get(':clientId') @Roles('ADMIN') @ApiOperation({ operationId: 'getClient', description: 'x-spec-id: API-016 · US-005' })
  get(@Param('clientId', ParseUUIDPipe) id: string) { return this.clients.get(id); }
  @Patch(':clientId') @Roles('ADMIN') @ApiOperation({ operationId: 'updateClient', description: 'x-spec-id: API-017 · US-005' })
  update(@Param('clientId', ParseUUIDPipe) id: string, @Body() b: ClientInput, @CurrentUser() u: AuthUser) { return this.clients.update(id, b, u); }
  @Delete(':clientId') @Roles('ADMIN') @HttpCode(204) @ApiOperation({ operationId: 'deleteClient', description: 'x-spec-id: API-018 · US-005 · BRL-009' })
  remove(@Param('clientId', ParseUUIDPipe) id: string) { return this.clients.remove(id); }
}
