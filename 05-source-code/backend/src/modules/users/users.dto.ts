// Implements: US-003, US-004, US-026 | API-005…API-013, API-055 – DTOs mirror openapi.yaml UserCreate, UserUpdate, ResetPasswordRequest, JobRoleRateUpdate
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsIn, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';
import { system_role } from '@prisma/client';
import { MSG } from '../../common/messages';
import { PASSWORD_RULE } from '../auth/auth.dto';

const ROLES = ['ADMIN', 'DIRECTOR', 'PMO_MANAGER', 'PROJECT_MANAGER', 'TEAM_MEMBER'];

export class UserCreate {
  @ApiProperty({ maxLength: 100 }) @IsNotEmpty() @IsString() @MaxLength(100) fullName: string;
  @ApiProperty({ maxLength: 254, format: 'email' }) @IsNotEmpty() @IsEmail() @MaxLength(254) email: string;
  @ApiProperty({ format: 'uuid' }) @IsNotEmpty() @IsUUID('loose' as any) jobRoleId: string;
  @ApiProperty({ enum: ROLES }) @IsNotEmpty() @IsEnum(system_role) systemRole: system_role;
  @ApiProperty({ minLength: 10, maxLength: 128, pattern: PASSWORD_RULE.source })
  @IsNotEmpty() @IsString() @MaxLength(128) @MinLength(10, { message: MSG['MSG-005'] }) @Matches(PASSWORD_RULE, { message: MSG['MSG-005'] }) temporaryPassword: string;
}
export class UserUpdate {
  @ApiPropertyOptional({ maxLength: 100 }) @IsOptional() @IsNotEmpty() @IsString() @MaxLength(100) fullName?: string;
  @ApiPropertyOptional({ maxLength: 254 }) @IsOptional() @IsEmail() @MaxLength(254) email?: string;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID('loose' as any) jobRoleId?: string;
  @ApiPropertyOptional({ enum: ROLES }) @IsOptional() @IsEnum(system_role) systemRole?: system_role;
}
export class ResetPasswordRequest {
  @ApiProperty({ minLength: 10, maxLength: 128, pattern: PASSWORD_RULE.source })
  @IsNotEmpty() @IsString() @MaxLength(128) @MinLength(10, { message: MSG['MSG-005'] }) @Matches(PASSWORD_RULE, { message: MSG['MSG-005'] }) temporaryPassword: string;
}
export class UserListQuery {
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) q?: string;
  @ApiPropertyOptional({ enum: ROLES }) @IsOptional() @IsEnum(system_role) systemRole?: system_role;
  @ApiPropertyOptional({ enum: ['ACTIVE', 'INACTIVE'] }) @IsOptional() @IsIn(['ACTIVE', 'INACTIVE']) status?: 'ACTIVE' | 'INACTIVE';
  @ApiPropertyOptional() @IsOptional() @IsString() sort?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) page?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(100) pageSize?: number;
}
export class JobRoleRateUpdate {
  @ApiProperty({ minimum: 0, multipleOf: 0.01 })
  @IsNotEmpty() @IsNumber({ maxDecimalPlaces: 2 }, { message: MSG['MSG-060'] }) @Min(0, { message: MSG['MSG-060'] }) hourlyCostRate: number;
}
