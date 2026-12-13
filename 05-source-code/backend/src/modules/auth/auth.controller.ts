// Implements: US-001, US-002 | API-001, API-002, API-003, API-004
import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AllowPendingPassword, AuthUser, CurrentUser, Public } from '../../common/auth.decorators';
import { AuthService } from './auth.service';
import { ChangePasswordRequest, LoginRequest } from './auth.dto';

@ApiTags('EP-01 User access and administration')
@ApiBearerAuth()
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Public() @Post('login') @HttpCode(200)
  @ApiOperation({ operationId: 'login', summary: 'Sign in', description: 'x-spec-id: API-001 · US-001' })
  @ApiResponse({ status: 200, description: 'LoginResponse' }) @ApiResponse({ status: 401 }) @ApiResponse({ status: 423, description: 'Account locked (BRL-005)' })
  login(@Body() b: LoginRequest) { return this.auth.login(b.email, b.password); }

  @AllowPendingPassword() @Post('logout') @HttpCode(204)
  @ApiOperation({ operationId: 'logout', summary: 'Sign out', description: 'x-spec-id: API-002 · US-001' })
  logout(@CurrentUser() u: AuthUser) { return this.auth.logout(u); }

  @AllowPendingPassword() @Get('me')
  @ApiOperation({ operationId: 'getCurrentUser', summary: 'Current user', description: 'x-spec-id: API-003 · US-001, US-002' })
  me(@CurrentUser() u: AuthUser) { return this.auth.me(u); }

  @AllowPendingPassword() @Post('change-password') @HttpCode(204)
  @ApiOperation({ operationId: 'changePassword', summary: 'Change own password', description: 'x-spec-id: API-004 · US-002' })
  @ApiResponse({ status: 422, description: 'MSG-073 current password incorrect' })
  changePassword(@CurrentUser() u: AuthUser, @Body() b: ChangePasswordRequest) { return this.auth.changePassword(u, b.currentPassword, b.newPassword); }
}
