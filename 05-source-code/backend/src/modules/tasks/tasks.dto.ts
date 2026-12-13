// Implements: US-013…US-017 | API-032…API-042 – DTOs mirror openapi.yaml TaskInput, TaskStatusChange, CommentInput
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsArray, IsBoolean, IsDateString, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Max, MaxLength, Min } from 'class-validator';
import { task_priority, task_status } from '@prisma/client';
import { MSG } from '../../common/messages';

const toArray = ({ value }: { value: unknown }) => (value === undefined || value === '' ? undefined : Array.isArray(value) ? value : String(value).split(','));
const toBool = ({ value }: { value: unknown }) => (value === 'true' || value === true ? true : value === 'false' || value === false ? false : undefined);

export class TaskInput {
  @ApiProperty({ maxLength: 150 }) @IsNotEmpty() @IsString() @MaxLength(150) title: string;
  @ApiPropertyOptional({ maxLength: 4000, nullable: true }) @IsOptional() @IsString() @MaxLength(4000) description?: string | null;
  @ApiPropertyOptional({ format: 'uuid', nullable: true }) @IsOptional() @IsUUID('loose' as any) assigneeId?: string | null;
  @ApiPropertyOptional({ format: 'uuid', nullable: true }) @IsOptional() @IsUUID('loose' as any) milestoneId?: string | null;
  @ApiPropertyOptional({ enum: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'] }) @IsOptional() @IsEnum(task_priority) priority?: task_priority;
  @ApiPropertyOptional({ minimum: 0, multipleOf: 0.25, nullable: true }) @IsOptional() @IsNumber({}, { message: MSG['MSG-041'] }) estimateHours?: number | null;
  @ApiPropertyOptional({ format: 'date', nullable: true }) @IsOptional() @IsDateString({ strict: true }) dueDate?: string | null;
}
export class TaskStatusChange { @ApiProperty({ enum: ['TO_DO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'] }) @IsNotEmpty() @IsEnum(task_status) status: task_status; }
export class CommentInput { @ApiProperty({ maxLength: 2000, minLength: 1 }) @IsNotEmpty() @IsString() @MaxLength(2000) body: string; }
export class TaskListQuery {
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(150) q?: string;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID('loose' as any) assigneeId?: string;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID('loose' as any) milestoneId?: string;
  @ApiPropertyOptional({ type: [String] }) @IsOptional() @Transform(toArray) @IsArray() @IsEnum(task_priority, { each: true }) priority?: task_priority[];
  @ApiPropertyOptional() @IsOptional() @Transform(toBool) @IsBoolean() overdueOnly?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsString() sort?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) page?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(100) pageSize?: number;
}
export class MyTaskQuery {
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID('loose' as any) projectId?: string;
  @ApiPropertyOptional({ type: [String] }) @IsOptional() @Transform(toArray) @IsArray() @IsEnum(task_status, { each: true }) status?: task_status[];
  @ApiPropertyOptional() @IsOptional() @IsString() sort?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) page?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(100) pageSize?: number;
}
