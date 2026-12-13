// Implements: US-003, US-004, US-026 | API-005…API-013, API-055
import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser, Roles } from '../../common/auth.decorators';
import { UsersService } from './users.service';
import { JobRoleRateUpdate, ResetPasswordRequest, UserCreate, UserListQuery, UserUpdate } from './users.dto';

@ApiTags('EP-01 User access and administration')
@ApiBearerAuth()
@Roles('ADMIN')
@Controller()
export class UsersController {
  constructor(private users: UsersService) {}

  @Get('users') @ApiOperation({ operationId: 'listUsers', description: 'x-spec-id: API-005 · US-003' })
  list(@Query() q: UserListQuery) { return this.users.list(q); }

  @Post('users') @ApiOperation({ operationId: 'createUser', description: 'x-spec-id: API-006 · US-003' })
  create(@Body() b: UserCreate, @CurrentUser() u: AuthUser) { return this.users.create(b, u); }

  @Get('users/:userId') @ApiOperation({ operationId: 'getUser', description: 'x-spec-id: API-007 · US-004' })
  async get(@Param('userId', ParseUUIDPipe) id: string) { return this.users.toDto(await this.users.get(id)); }

  @Patch('users/:userId') @ApiOperation({ operationId: 'updateUser', description: 'x-spec-id: API-008 · US-004' })
  update(@Param('userId', ParseUUIDPipe) id: string, @Body() b: UserUpdate, @CurrentUser() u: AuthUser) { return this.users.update(id, b, u); }

  @Post('users/:userId/deactivate') @HttpCode(200) @ApiOperation({ operationId: 'deactivateUser', description: 'x-spec-id: API-009 · US-004 · BRL-054' })
  deactivate(@Param('userId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.users.setStatus(id, 'INACTIVE', u); }

  @Post('users/:userId/activate') @HttpCode(200) @ApiOperation({ operationId: 'activateUser', description: 'x-spec-id: API-010 · US-004' })
  activate(@Param('userId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.users.setStatus(id, 'ACTIVE', u); }

  @Post('users/:userId/unlock') @HttpCode(200) @ApiOperation({ operationId: 'unlockUser', description: 'x-spec-id: API-011 · US-004 · BRL-005' })
  unlock(@Param('userId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.users.unlock(id, u); }

  @Post('users/:userId/reset-password') @HttpCode(204) @ApiOperation({ operationId: 'resetUserPassword', description: 'x-spec-id: API-012 · US-004 · BRL-007' })
  reset(@Param('userId', ParseUUIDPipe) id: string, @Body() b: ResetPasswordRequest, @CurrentUser() u: AuthUser) { return this.users.resetPassword(id, b.temporaryPassword, u); }

  @Get('job-roles') @ApiOperation({ operationId: 'listJobRoles', description: 'x-spec-id: API-013 · US-003, US-026' })
  jobRoles() { return this.users.jobRoles(); }

  @Patch('job-roles/:jobRoleId') @ApiOperation({ operationId: 'updateJobRoleRate', description: 'x-spec-id: API-055 · US-026 · BRL-047' })
  rate(@Param('jobRoleId', ParseUUIDPipe) id: string, @Body() b: JobRoleRateUpdate, @CurrentUser() u: AuthUser) { return this.users.updateRate(id, b.hourlyCostRate, u); }
}
