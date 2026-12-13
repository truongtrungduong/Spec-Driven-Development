// Implements: US-005 | API-014…API-018 – DTOs mirror openapi.yaml ClientInput
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Matches, Max, MaxLength, Min } from 'class-validator';

export class ClientInput {
  @ApiProperty({ maxLength: 100 }) @IsNotEmpty() @IsString() @MaxLength(100) name: string;
  @ApiProperty({ maxLength: 100 }) @IsNotEmpty() @IsString() @MaxLength(100) contactPerson: string;
  @ApiProperty({ maxLength: 254, format: 'email' }) @IsNotEmpty() @IsEmail() @MaxLength(254) contactEmail: string;
  @ApiPropertyOptional({ maxLength: 30, nullable: true }) @IsOptional() @IsString() @MaxLength(30) @Matches(/^[0-9 +()\-]*$/) phone?: string | null;
  @ApiPropertyOptional({ enum: ['ACTIVE', 'INACTIVE'] }) @IsOptional() @IsIn(['ACTIVE', 'INACTIVE']) status?: 'ACTIVE' | 'INACTIVE';
}
export class ClientListQuery {
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) q?: string;
  @ApiPropertyOptional({ enum: ['ACTIVE', 'INACTIVE'] }) @IsOptional() @IsIn(['ACTIVE', 'INACTIVE']) status?: 'ACTIVE' | 'INACTIVE';
  @ApiPropertyOptional() @IsOptional() @IsString() sort?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) page?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(100) pageSize?: number;
}
