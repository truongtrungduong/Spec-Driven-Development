// Implements: US-006…US-012 | API-019…API-031 – DTOs mirror openapi.yaml ProjectInput, ProjectTransition, MemberAdd, MilestoneInput, MilestoneUpdate
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { ArrayMinSize, IsArray, IsDateString, IsEnum, IsIn, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Max, MaxLength, Min } from 'class-validator';
import { milestone_status, project_status, project_type } from '@prisma/client';

const toArray = ({ value }: { value: unknown }) => (value === undefined || value === '' ? undefined : Array.isArray(value) ? value : String(value).split(','));

export class ProjectInput {
  @ApiProperty({ maxLength: 100 }) @IsNotEmpty() @IsString() @MaxLength(100) name: string;
  @ApiProperty({ format: 'uuid' }) @IsNotEmpty() @IsUUID('loose' as any) clientId: string;
  @ApiProperty({ enum: ['FIXED_PRICE', 'TIME_AND_MATERIALS'] }) @IsNotEmpty() @IsEnum(project_type) projectType: project_type;
  @ApiProperty({ format: 'date' }) @IsNotEmpty() @IsDateString({ strict: true }) startDate: string;
  @ApiProperty({ format: 'date' }) @IsNotEmpty() @IsDateString({ strict: true }) endDate: string;
  @ApiProperty({ minimum: 0, multipleOf: 0.01 }) @IsNotEmpty() @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) budgetHours: number;
  @ApiProperty({ minimum: 0, multipleOf: 0.01 }) @IsNotEmpty() @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) budgetAmount: number;
}
export class ProjectTransition {
  @ApiProperty({ enum: ['SUBMIT', 'APPROVE', 'REJECT', 'HOLD', 'RESUME', 'COMPLETE', 'CANCEL'] })
  @IsNotEmpty() @IsIn(['SUBMIT', 'APPROVE', 'REJECT', 'HOLD', 'RESUME', 'COMPLETE', 'CANCEL']) action: 'SUBMIT' | 'APPROVE' | 'REJECT' | 'HOLD' | 'RESUME' | 'COMPLETE' | 'CANCEL';
  @ApiPropertyOptional({ maxLength: 500, nullable: true }) @IsOptional() @IsString() @MaxLength(500) reason?: string | null;
}
export class ProjectListQuery {
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) q?: string;
  @ApiPropertyOptional({ type: [String], enum: ['DRAFT', 'PENDING_APPROVAL', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'CANCELLED'] })
  @IsOptional() @Transform(toArray) @IsArray() @IsEnum(project_status, { each: true }) status?: project_status[];
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID('loose' as any) pmId?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() sort?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) page?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(100) pageSize?: number;
}
export class MemberAdd {
  @ApiProperty({ type: [String], format: 'uuid' }) @IsArray() @ArrayMinSize(1) @IsUUID('loose' as any, { each: true }) userIds: string[];
}
export class CandidateQuery { @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) q?: string; }
export class MilestoneInput {
  @ApiProperty({ maxLength: 100 }) @IsNotEmpty() @IsString() @MaxLength(100) name: string;
  @ApiProperty({ format: 'date' }) @IsNotEmpty() @IsDateString({ strict: true }) dueDate: string;
}
export class MilestoneUpdate {
  @ApiPropertyOptional({ maxLength: 100 }) @IsOptional() @IsNotEmpty() @IsString() @MaxLength(100) name?: string;
  @ApiPropertyOptional({ format: 'date' }) @IsOptional() @IsDateString({ strict: true }) dueDate?: string;
  @ApiPropertyOptional({ enum: ['OPEN', 'ACHIEVED'] }) @IsOptional() @IsEnum(milestone_status) status?: milestone_status;
}
