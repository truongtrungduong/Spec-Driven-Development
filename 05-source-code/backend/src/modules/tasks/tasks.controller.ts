// Implements: US-013…US-017 | API-032…API-042
import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser, Roles } from '../../common/auth.decorators';
import { TasksService } from './tasks.service';
import { CommentInput, MyTaskQuery, TaskInput, TaskListQuery, TaskStatusChange } from './tasks.dto';

const VIEWERS = ['DIRECTOR', 'PMO_MANAGER', 'PROJECT_MANAGER', 'TEAM_MEMBER'] as const;

@ApiTags('EP-04 Milestones and tasks')
@ApiBearerAuth()
@Controller()
export class TasksController {
  constructor(private tasks: TasksService) {}

  @Get('projects/:projectId/tasks') @Roles(...VIEWERS) @ApiOperation({ operationId: 'listProjectTasks', description: 'x-spec-id: API-032 · US-014' })
  list(@Param('projectId', ParseUUIDPipe) id: string, @Query() q: TaskListQuery, @CurrentUser() u: AuthUser) { return this.tasks.list(id, q, u); }
  @Post('projects/:projectId/tasks') @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'createTask', description: 'x-spec-id: API-033 · US-013' })
  create(@Param('projectId', ParseUUIDPipe) id: string, @Body() b: TaskInput, @CurrentUser() u: AuthUser) { return this.tasks.create(id, b, u); }
  @Get('tasks/:taskId') @Roles(...VIEWERS) @ApiOperation({ operationId: 'getTask', description: 'x-spec-id: API-034 · US-013, US-014, US-015' })
  get(@Param('taskId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.tasks.get(id, u); }
  @Patch('tasks/:taskId') @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'updateTask', description: 'x-spec-id: API-035 · US-013' })
  update(@Param('taskId', ParseUUIDPipe) id: string, @Body() b: TaskInput, @CurrentUser() u: AuthUser) { return this.tasks.update(id, b, u); }
  @Delete('tasks/:taskId') @HttpCode(204) @Roles('PROJECT_MANAGER') @ApiOperation({ operationId: 'deleteTask', description: 'x-spec-id: API-037 · US-016 · BRL-029' })
  remove(@Param('taskId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.tasks.remove(id, u); }
  @Put('tasks/:taskId/status') @Roles('PROJECT_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'changeTaskStatus', description: 'x-spec-id: API-036 · US-014 · BRL-026' })
  status(@Param('taskId', ParseUUIDPipe) id: string, @Body() b: TaskStatusChange, @CurrentUser() u: AuthUser) { return this.tasks.changeStatus(id, b.status, u); }
  @Get('tasks/:taskId/comments') @Roles(...VIEWERS) @ApiOperation({ operationId: 'listComments', description: 'x-spec-id: API-038 · US-015' })
  comments(@Param('taskId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.tasks.comments(id, u); }
  @Post('tasks/:taskId/comments') @Roles('PROJECT_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'addComment', description: 'x-spec-id: API-039 · US-015' })
  addComment(@Param('taskId', ParseUUIDPipe) id: string, @Body() b: CommentInput, @CurrentUser() u: AuthUser) { return this.tasks.addComment(id, b.body, u); }
  @Patch('comments/:commentId') @Roles('PROJECT_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'updateComment', description: 'x-spec-id: API-040 · US-015' })
  updateComment(@Param('commentId', ParseUUIDPipe) id: string, @Body() b: CommentInput, @CurrentUser() u: AuthUser) { return this.tasks.updateComment(id, b.body, u); }
  @Delete('comments/:commentId') @HttpCode(204) @Roles('PROJECT_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'deleteComment', description: 'x-spec-id: API-041 · US-015' })
  deleteComment(@Param('commentId', ParseUUIDPipe) id: string, @CurrentUser() u: AuthUser) { return this.tasks.deleteComment(id, u); }
  @Get('me/tasks') @Roles('PROJECT_MANAGER', 'TEAM_MEMBER') @ApiOperation({ operationId: 'listMyTasks', description: 'x-spec-id: API-042 · US-017' })
  mine(@Query() q: MyTaskQuery, @CurrentUser() u: AuthUser) { return this.tasks.mine(q, u); }
}
