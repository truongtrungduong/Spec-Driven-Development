// Implements: US-001, US-002 | API-001, API-004 – DTOs mirror openapi.yaml LoginRequest, ChangePasswordRequest
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { MSG } from '../../common/messages';

export const PASSWORD_RULE = /^(?=.*[A-Za-z])(?=.*[0-9]).{10,}$/; // BRL-004

export class LoginRequest {
  @ApiProperty({ maxLength: 254, format: 'email' }) @IsNotEmpty() @IsEmail() @MaxLength(254) email: string;
  @ApiProperty({ maxLength: 128 }) @IsNotEmpty() @IsString() @MaxLength(128) password: string;
}
export class ChangePasswordRequest {
  @ApiProperty({ maxLength: 128 }) @IsNotEmpty() @IsString() @MaxLength(128) currentPassword: string;
  @ApiProperty({ maxLength: 128, minLength: 10, pattern: PASSWORD_RULE.source })
  @IsNotEmpty() @IsString() @MaxLength(128) @MinLength(10, { message: MSG['MSG-005'] }) @Matches(PASSWORD_RULE, { message: MSG['MSG-005'] }) newPassword: string;
}
