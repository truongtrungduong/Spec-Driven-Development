// Implements: US-021, US-022, US-027, US-029, US-030, US-031 | API-053, API-054, API-056…API-062
import { Body, Controller, Get, Param, ParseUUIDPipe, Put, Query, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiProduces, ApiTags } from '@nestjs/swagger';
import { Response } from 'express';
import { AuthUser, CurrentUser, Roles } from '../../common/auth.decorators';
import { ReportsService } from './reports.service';
import { AllocationQuery, AllocationUpsert, ComplianceQuery, PortfolioQuery, StatusReportInput } from './reports.dto';

@ApiBearerAuth()
@Controller()
export class ReportsController {
  constructor(private r: ReportsService) {}

  @ApiTags('EP-06 Portfolio and reporting') @Get('portfolio') @Roles('DIRECTOR', 'PMO_MANAGER') @ApiOperation({ operationId: 'getPortfolio', description: 'x-spec-id: API-053 · US-021, US-027' })
  portfolio(@Query() q: PortfolioQuery) { return this.r.portfolio(q); }

  @ApiTags('EP-06 Portfolio and reporting') @Get('reports/timesheet-compliance') @Roles('PMO_MANAGER') @ApiOperation({ operationId: 'getTimesheetCompliance', description: 'x-spec-id: API-054 · US-022 · BRL-043' })
  compliance(@Query() q: ComplianceQuery) { return this.r.compliance(q); }

  @ApiTags('EP-09 Budget control') @Get('projects/:projectId/budget') @Roles('DIRECTOR', 'PMO_MANAGER') @ApiOperation({ operationId: 'getProjectBudget', description: 'x-spec-id: API-056 · US-027 · BRL-048, BRL-049' })
  budget(@Param('projectId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.r.projectBudget(id, u); }

  @ApiTags('EP-10 Resource allocation') @Get('allocations') @Roles('PMO_MANAGER') @ApiOperation({ operationId: 'getAllocationGrid', description: 'x-spec-id: API-057 · US-029' })
  grid(@Query() q: AllocationQuery) { return this.r.allocationGrid(q); }

  @ApiTags('EP-10 Resource allocation') @Put('allocations') @Roles('PMO_MANAGER') @ApiOperation({ operationId: 'upsertAllocation', description: 'x-spec-id: API-058 · US-029 · BRL-051, BRL-052' })
  upsert(@Body() b: AllocationUpsert, @CurrentUser() u: AuthUser) { return this.r.upsertAllocation(b, u); }

  @ApiTags('EP-10 Resource allocation') @Get('projects/:projectId/allocations') @Roles('PMO_MANAGER', 'PROJECT_MANAGER') @ApiOperation({ operationId: 'getProjectAllocations', description: 'x-spec-id: API-059 · US-030' })
  projectAllocations(@Param('projectId', ParseUUIDPipe) id: string, @Query() q: AllocationQuery, @CurrentUser() u: AuthUser) { return this.r.projectAllocations(id, q, u); }

  @ApiTags('EP-11 Client status report') @Get('projects/:projectId/status-reports/:week') @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'getStatusReport', description: 'x-spec-id: API-060 · US-031' })
  report(@Param('projectId', ParseUUIDPipe) id: string, @Param('week') week: string, @CurrentUser() u: AuthUser) { return this.r.statusReport(id, week, u); }

  @ApiTags('EP-11 Client status report') @Put('projects/:projectId/status-reports/:week') @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'saveStatusReport', description: 'x-spec-id: API-061 · US-031 · BRL-053' })
  save(@Param('projectId', ParseUUIDPipe) id: string, @Param('week') week: string, @Body() b: StatusReportInput, @CurrentUser() u: AuthUser) { return this.r.saveStatusReport(id, week, b, u); }

  @ApiTags('EP-11 Client status report') @Get('projects/:projectId/status-reports/:week/pdf') @Roles('PROJECT_MANAGER') @ApiProduces('application/pdf')
  @ApiOperation({ operationId: 'exportStatusReportPdf', description: 'x-spec-id: API-062 · US-031' })
  async pdf(@Param('projectId', ParseUUIDPipe) id: string, @Param('week') week: string, @CurrentUser() u: AuthUser, @Res() res: Response) {
    const { filename, pdf } = await this.r.statusReportPdf(id, week, u);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition, X-Refreshed-Token');
    res.end(pdf);
  }
}
