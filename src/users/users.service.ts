import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Role, User } from '../entities/user.entity.js';

@Injectable()
export class UsersService implements OnModuleInit {
  private readonly logger = new Logger('Users');

  constructor(
    @InjectRepository(User) private readonly repo: Repository<User>,
    private readonly config: ConfigService,
  ) {}

  // Creates the first admin from .env if it does not exist yet
  async onModuleInit() {
    const email = this.config.get<string>('ADMIN_EMAIL');
    const password = this.config.get<string>('ADMIN_PASSWORD');
    if (!email || !password) return;
    if (await this.findByEmail(email)) return;
    await this.create({
      email,
      username: 'admin',
      password: await bcrypt.hash(password, 10),
      role: Role.ADMIN,
    });
    this.logger.log(`Admin seeded: ${email}`);
  }

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  async create(data: {
    email: string;
    username: string;
    password: string; // already hashed
    role: Role;
  }) {
    if (await this.findByEmail(data.email)) {
      throw new ConflictException('unsuccessful operation');
    }
    return this.repo.save(this.repo.create(data));
  }

  async getProfile(id: number) {
    const user = await this.repo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    const { password, ...safe } = user;
    return safe;
  }
}