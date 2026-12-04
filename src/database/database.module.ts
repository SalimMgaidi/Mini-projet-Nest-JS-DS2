import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { User } from '../entities/user.entity.js';
import { SparePart } from '../entities/spare-part.entity.js';
import { Device } from '../entities/device.entity.js';
import { Intervention } from '../entities/intervention.entity.js';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql' as const,
        url: config.get<string>('DATABASE_URL'),
        ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
        entities: [User, SparePart, Device, Intervention],
        synchronize: true,
      }),
    }),
  ],
})
export class DatabaseModule implements OnModuleInit {
  constructor(private dataSource: DataSource) {}

  onModuleInit() {
    if (this.dataSource.isInitialized) {
      console.log(' Database connected');
    }
  }
}