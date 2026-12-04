import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service.js';
import { Role } from '../entities/user.entity.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import type { JwtUser } from './jwt-user.interface.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto, caller: JwtUser | null) {
    // Default is TECH. Only an admin can create another admin.
    if (dto.role === Role.ADMIN && caller?.role !== Role.ADMIN) {
      throw new ForbiddenException('Only an admin can create an admin');
    }
    const user = await this.usersService.create({
      email: dto.email,
      username: dto.username,
      password: await bcrypt.hash(dto.password, 10),
      role: dto.role ?? Role.TECH,
    });
    const { password, ...safe } = user;
    return safe;
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const payload = { sub: user.id, role: user.role };
    return { access_token: await this.jwtService.signAsync(payload) };
  }
}