import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SparePart } from '../entities/spare-part.entity.js';
import { PartsService } from './parts.service.js';
import { PartsController } from './parts.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([SparePart])],
  providers: [PartsService],
  controllers: [PartsController],
  exports: [PartsService],
})
export class PartsModule {}

