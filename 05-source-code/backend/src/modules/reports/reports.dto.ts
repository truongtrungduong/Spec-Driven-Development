// Implements: US-021, US-022, US-029, US-030, US-031 | API-053, API-054, API-057…API-062
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsArray, IsDateString, IsEnum, IsIn, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Matches, Max, MaxLength, Min, ValidateIf } from 'class-validator';
import { project_status } from '@prisma/client';
import { MSG } from '../../common/messages';

const toArray = ({ value }: { value: unknown }) => (value === undefined || value === '' ? undefined : Array.isArray(value) ? value : String(value).split(','));

export class PortfolioQuery {
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) q?: string;
  @ApiPropertyOptional({ type: [String] }) @IsOptional() @Transform(toArray) @IsArray() @IsEnum(project_status, { each: true }) status?: project_status[];
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID('loose' as any) pmId?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() sort?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) page?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(100) pageSize?: number;
}
export class ComplianceQuery {
  @ApiPropertyOptional({ example: '2026-W49' }) @IsOptional() @Matches(/^[0-9]{4}-W[0-9]{2}$/) week?: string;
  @ApiPropertyOptional({ enum: ['ON_TIME', 'LATE', 'NOT_SUBMITTED'] }) @IsOptional() @IsIn(['ON_TIME', 'LATE', 'NOT_SUBMITTED']) result?: 'ON_TIME' | 'LATE' | 'NOT_SUBMITTED';
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID('loose' as any) jobRoleId?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() sort?: string;
}
export class AllocationQuery {
  @ApiPropertyOptional({ format: 'date' }) @IsOptional() @IsDateString({ strict: true }) fromWeek?: string;
  @ApiPropertyOptional({ minimum: 1, maximum: 26 }) @IsOptional() @IsInt() @Min(1) @Max(26) weeks?: number;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID('loose' as any) jobRoleId?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) q?: string;
}
export class AllocationUpsert {
  @ApiProperty({ format: 'uuid' }) @IsUUID('loose' as any) userId: string;
  @ApiProperty({ format: 'uuid' }) @IsUUID('loose' as any) projectId: string;
  @ApiProperty({ format: 'date' }) @IsDateString({ strict: true }) weekStart: string;
  @ApiPropertyOptional({ minimum: 1, maximum: 100, nullable: true, description: 'Empty clears the cell' })
  @ValidateIf((o) => o.percent !== null && o.percent !== undefined) @IsInt({ message: MSG['MSG-072'] }) @Min(1, { message: MSG['MSG-072'] }) @Max(100, { message: MSG['MSG-072'] }) percent?: number | null;
}
export class StatusReportInput {
  @ApiPropertyOptional({ maxLength: 2000, nullable: true }) @IsOptional() @IsString() @MaxLength(2000) risksIssues?: string | null;
  @ApiPropertyOptional({ maxLength: 2000, nullable: true }) @IsOptional() @IsString() @MaxLength(2000) nextWeekPlan?: string | null;
}
export class WeekParam { @IsNotEmpty() @Matches(/^[0-9]{4}-W[0-9]{2}$/) week: string; }
