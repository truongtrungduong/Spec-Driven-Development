// Implements: US-006…US-012 | API-019…API-031
import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser, Roles } from '../../common/auth.decorators';
import { AccessService } from '../core/access.service';
import { ProjectsService } from './projects.service';
import { MembersService } from './members.service';
import { CandidateQuery, MemberAdd, MilestoneInput, MilestoneUpdate, ProjectInput, ProjectListQuery, ProjectTransition } from './projects.dto';

const VIEWERS = ['DIRECTOR', 'PMO_MANAGER', 'PROJECT_MANAGER', 'TEAM_MEMBER'] as const;

@ApiTags('EP-03 Project management')
@ApiBearerAuth()
@Controller()
export class ProjectsController {
  constructor(private projects: ProjectsService, private members: MembersService, private access: AccessService) {}

  @Get('projects') @Roles(...VIEWERS) @ApiOperation({ operationId: 'listProjects', description: 'x-spec-id: API-019 · US-010, US-008' })
  list(@Query() q: ProjectListQuery, @CurrentUser() u: AuthUser) { return this.projects.list(q, u); }

  @Post('projects') @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'createProject', description: 'x-spec-id: API-020 · US-006' })
  create(@Body() b: ProjectInput, @CurrentUser() u: AuthUser) { return this.projects.create(b, u); }

  @Get('projects/:projectId') @Roles(...VIEWERS) @ApiOperation({ operationId: 'getProject', description: 'x-spec-id: API-021 · US-010' })
  async get(@Param('projectId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { await this.access.viewProject(u, id); return this.projects.detail(id, u); }

  @Patch('projects/:projectId') @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'updateProject', description: 'x-spec-id: API-022 · US-006' })
  update(@Param('projectId', ParseUUIDPipe) id: string, @Body() b: ProjectInput, @CurrentUser() u: AuthUser) { return this.projects.update(id, b, u); }

  @Post('projects/:projectId/transitions') @HttpCode(200) @Roles('PROJECT_MANAGER', 'DIRECTOR')
  @ApiOperation({ operationId: 'transitionProject', description: 'x-spec-id: API-023 · US-007, US-008, US-009 · BRL-015' })
  transition(@Param('projectId', ParseUUIDPipe) id: string, @Body() b: ProjectTransition, @CurrentUser() u: AuthUser) { return this.projects.transition(id, b, u); }

  @Get('projects/:projectId/status-history') @Roles(...VIEWERS) @ApiOperation({ operationId: 'listProjectStatusHistory', description: 'x-spec-id: API-024 · US-010' })
  history(@Param('projectId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.projects.history(id, u); }

  @Get('projects/:projectId/members') @Roles(...VIEWERS) @ApiOperation({ operationId: 'listProjectMembers', description: 'x-spec-id: API-025 · US-011' })
  listMembers(@Param('projectId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.members.members(id, u); }

  @Get('projects/:projectId/member-candidates') @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'listMemberCandidates', description: 'x-spec-id: API-026 · US-011 · BRL-020' })
  candidates(@Param('projectId', ParseUUIDPipe) id: string, @Query() q: CandidateQuery, @CurrentUser() u: AuthUser) { return this.members.candidates(id, q.q, u); }

  @Post('projects/:projectId/members') @HttpCode(200) @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'addProjectMembers', description: 'x-spec-id: API-027 · US-011' })
  addMembers(@Param('projectId', ParseUUIDPipe) id: string, @Body() b: MemberAdd, @CurrentUser() u: AuthUser) { return this.members.add(id, b.userIds, u); }

  @Delete('projects/:projectId/members/:userId') @HttpCode(204) @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'removeProjectMember', description: 'x-spec-id: API-028 · US-011 · BRL-021, BRL-022' })
  removeMember(@Param('projectId', ParseUUIDPipe) id: string, @Param('userId', ParseUUIDPipe) userId: string, @CurrentUser() u: AuthUser) { return this.members.remove(id, userId, u); }

  @Get('projects/:projectId/milestones') @Roles(...VIEWERS) @ApiOperation({ operationId: 'listMilestones', description: 'x-spec-id: API-029 · US-012' })
  milestones(@Param('projectId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.members.milestones(id, u); }

  @Post('projects/:projectId/milestones') @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'createMilestone', description: 'x-spec-id: API-030 · US-012' })
  createMilestone(@Param('projectId', ParseUUIDPipe) id: string, @Body() b: MilestoneInput, @CurrentUser() u: AuthUser) { return this.members.createMilestone(id, b, u); }

  @Patch('milestones/:milestoneId') @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'updateMilestone', description: 'x-spec-id: API-031 · US-012' })
  updateMilestone(@Param('milestoneId', ParseUUIDPipe) id: string, @Body() b: MilestoneUpdate, @CurrentUser() u: AuthUser) { return this.members.updateMilestone(id, b, u); }
}
