import { SetMetadata } from '@nestjs/common';
import { Role } from '../../entities/user.entity.js';

export const Roles = (...roles: Role[]) => SetMetadata('roles', roles);