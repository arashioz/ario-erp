import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { RbacService } from './rbac.service';
import { SystemRole } from '../common/permissions.constants';

class CreateUserDto {
  @IsString()
  username: string;

  @IsString()
  displayName: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsEnum(SystemRole)
  role: SystemRole;

  @IsOptional()
  @IsArray()
  permissions?: string[];
}

class UpdateUserDto {
  @IsOptional()
  @IsString()
  displayName?: string;

  @IsOptional()
  @IsEnum(SystemRole)
  role?: SystemRole;

  @IsOptional()
  @IsArray()
  permissions?: string[];

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsString()
  @MinLength(6)
  password?: string;
}

class LoginDto {
  @IsString()
  username: string;

  @IsString()
  password: string;
}

@ApiTags('RBAC')
@Controller('rbac')
export class RbacController {
  constructor(private readonly rbacService: RbacService) {}

  @Get('roles')
  @ApiOperation({ summary: 'List system roles and default permissions' })
  roles() {
    return this.rbacService.listRoles();
  }

  @Get('permissions')
  @ApiOperation({ summary: 'List all granular permissions' })
  permissions() {
    return this.rbacService.listPermissions();
  }

  @Get('users')
  @ApiOperation({ summary: 'List admin users' })
  users() {
    return this.rbacService.listUsers();
  }

  @Post('users')
  @ApiOperation({ summary: 'Create admin user' })
  createUser(@Body() dto: CreateUserDto) {
    return this.rbacService.createUser(dto);
  }

  @Put('users/:id')
  @ApiOperation({ summary: 'Update admin user' })
  updateUser(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.rbacService.updateUser(id, dto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Validate credentials (foundation auth)' })
  async login(@Body() dto: LoginDto) {
    const user = await this.rbacService.validateLogin(dto.username, dto.password);
    if (!user) return { ok: false, message: 'نام کاربری یا رمز نادرست است' };
    return { ok: true, user };
  }
}
