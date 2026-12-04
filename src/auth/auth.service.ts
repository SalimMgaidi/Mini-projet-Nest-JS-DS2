import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  register(dto: RegisterDto) {
    return { message: 'register not implemented yet', email: dto.email };
  }

  login(dto: LoginDto) {
    return { message: 'login not implemented yet', email: dto.email };
  }
}