// Implements: US-018, US-019, US-020 | API-043…API-052 – DTOs mirror openapi.yaml TimesheetSave, RejectRequest, BulkApproveRequest
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsDateString, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Matches, Max, MaxLength, Min, ValidateNested } from 'class-validator';
import { block_status } from '@prisma/client';
import { MSG } from '../../common/messages';

export class EntryInput {
  @ApiProperty({ format: 'uuid' }) @IsUUID('loose' as any) taskId: string;
  @ApiProperty({ format: 'date' }) @IsDateString({ strict: true }) workDate: string;
  @ApiPropertyOptional({ minimum: 0, multipleOf: 0.25, nullable: true, description: 'Empty or 0 clears the cell' })
  @IsOptional() @IsNumber({}, { message: MSG['MSG-041'] }) hours?: number | null;
}
export class TimesheetSave {
  @ApiProperty({ type: [EntryInput] }) @IsArray() @ValidateNested({ each: true }) @Type(() => EntryInput) entries: EntryInput[];
}
export class RejectRequest {
  @ApiProperty({ maxLength: 500, minLength: 1 }) @IsNotEmpty({ message: MSG['MSG-050'] }) @IsString() @MaxLength(500) comment: string;
}
export class BulkApproveRequest {
  @ApiProperty({ type: [String], format: 'uuid' }) @IsArray() @ArrayMinSize(1) @IsUUID('loose' as any, { each: true }) blockIds: string[];
}
export class LoggableQuery { @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(150) q?: string; }
export class ApprovalQuery {
  @ApiPropertyOptional({ example: '2026-W49' }) @IsOptional() @Matches(/^[0-9]{4}-W[0-9]{2}$/) week?: string;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID('loose' as any) projectId?: string;
  @ApiPropertyOptional({ enum: ['SUBMITTED', 'APPROVED', 'REJECTED'] }) @IsOptional() @IsEnum(block_status) status?: block_status;
  @ApiPropertyOptional() @IsOptional() @IsString() sort?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) page?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(100) pageSize?: number;
}
