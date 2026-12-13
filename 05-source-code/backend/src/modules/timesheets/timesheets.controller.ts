// Implements: US-018, US-019, US-020 | API-043…API-052
import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser, Roles } from '../../common/auth.decorators';
import { TimesheetsService } from './timesheets.service';
import { ApprovalQuery, BulkApproveRequest, LoggableQuery, RejectRequest, TimesheetSave } from './timesheets.dto';

@ApiTags('EP-05 Timesheets')
@ApiBearerAuth()
@Controller()
export class TimesheetsController {
  constructor(private ts: TimesheetsService) {}

  @Get('me/timesheets/:week') @Roles('PROJECT_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'getMyTimesheet', description: 'x-spec-id: API-043 · US-018, US-019 · BRL-032' })
  get(@Param('week') week: string, @CurrentUser() u: AuthUser) { return this.ts.getWeek(u, week); }
  @Put('me/timesheets/:week/entries') @Roles('PROJECT_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'saveMyTimesheetEntries', description: 'x-spec-id: API-044 · US-018' })
  save(@Param('week') week: string, @Body() b: TimesheetSave, @CurrentUser() u: AuthUser) { return this.ts.save(u, week, b.entries); }
  @Get('me/timesheets/:week/loggable-tasks') @Roles('PROJECT_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'listLoggableTasks', description: 'x-spec-id: API-045 · US-018 · BRL-035' })
  loggable(@Param('week') week: string, @Query() q: LoggableQuery, @CurrentUser() u: AuthUser) { return this.ts.loggable(u, week, q.q); }
  @Post('me/timesheets/:week/submit') @HttpCode(200) @Roles('PROJECT_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'submitMyTimesheet', description: 'x-spec-id: API-046 · US-019 · BRL-036' })
  submit(@Param('week') week: string, @CurrentUser() u: AuthUser) { return this.ts.submit(u, week); }
  @Post('timesheet-blocks/:blockId/resubmit') @HttpCode(200) @Roles('PROJECT_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'resubmitBlock', description: 'x-spec-id: API-047 · US-019' })
  resubmit(@Param('blockId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.ts.resubmit(u, id); }

  @Get('timesheet-blocks') @Roles('PROJECT_MANAGER', 'PMO_MANAGER') @ApiOperation({ operationId: 'listApprovalBlocks', description: 'x-spec-id: API-048 · US-020 · BRL-038, BRL-039' })
  list(@Query() q: ApprovalQuery, @CurrentUser() u: AuthUser) { return this.ts.approvals(u, q); }
  @Post('timesheet-blocks/bulk-approve') @HttpCode(200) @Roles('PROJECT_MANAGER', 'PMO_MANAGER') @ApiOperation({ operationId: 'bulkApproveBlocks', description: 'x-spec-id: API-052 · US-020' })
  bulk(@Body() b: BulkApproveRequest, @CurrentUser() u: AuthUser) { return this.ts.bulkApprove(u, b.blockIds); }
  @Get('timesheet-blocks/:blockId') @Roles('PROJECT_MANAGER', 'PMO_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'getBlock', description: 'x-spec-id: API-049 · US-020, US-019' })
  block(@Param('blockId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.ts.block(u, id); }
  @Post('timesheet-blocks/:blockId/approve') @HttpCode(200) @Roles('PROJECT_MANAGER', 'PMO_MANAGER') @ApiOperation({ operationId: 'approveBlock', description: 'x-spec-id: API-050 · US-020' })
  approve(@Param('blockId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.ts.approve(u, id); }
  @Post('timesheet-blocks/:blockId/reject') @HttpCode(200) @Roles('PROJECT_MANAGER', 'PMO_MANAGER') @ApiOperation({ operationId: 'rejectBlock', description: 'x-spec-id: API-051 · US-020' })
  reject(@Param('blockId', ParseUUIDPipe) id: string, @Body() b: RejectRequest, @CurrentUser() u: AuthUser) { return this.ts.reject(u, id, b.comment); }
}
