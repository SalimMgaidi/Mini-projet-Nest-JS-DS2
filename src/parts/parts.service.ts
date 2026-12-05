import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SparePart } from '../entities/spare-part.entity.js';
import { CreatePartDto } from './dto/create-part.dto.js';
import { UpdatePartDto } from './dto/update-part.dto.js';

@Injectable()
export class PartsService {
  constructor(
    @InjectRepository(SparePart)
    private readonly repo: Repository<SparePart>,
  ) {}

  create(dto: CreatePartDto) {
    const part = this.repo.create(dto);
    return this.repo.save(part);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const part = await this.repo.findOne({ where: { id } });
    if (!part) {
      throw new NotFoundException(`Spare part #${id} not found`);
    }
    return part;
  }

  async update(id: number, dto: UpdatePartDto) {
    const part = await this.findOne(id);
    Object.assign(part, dto);
    return this.repo.save(part);
  }

  async remove(id: number) {
    const part = await this.findOne(id);
    await this.repo.remove(part);
    return { deleted: true, id };
  }
}

