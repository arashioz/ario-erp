import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator';
import { PermissionKey, ROLE_PERMISSIONS, SystemRole } from '../../common/permissions.constants';

/**
 * Foundation guard — reads role/permissions from headers until JWT auth is wired.
 * Headers: x-user-role, x-user-permissions (comma-separated)
 * Admin role always passes.
 */
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<PermissionKey[]>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required?.length) return true;

    const req = context.switchToHttp().getRequest();
    const role = (req.headers['x-user-role'] as string) || SystemRole.ADMIN;
    if (role === SystemRole.ADMIN) return true;

    const rolePerms = ROLE_PERMISSIONS[role as SystemRole] || [];
    const headerPerms = String(req.headers['x-user-permissions'] || '')
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);
    const granted = new Set<string>([...rolePerms, ...headerPerms]);
    return required.every((p) => granted.has(p));
  }
}
