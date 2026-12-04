import { Role } from '../entities/user.entity.js';

export interface JwtUser {
  id: number;
  role: Role;
}