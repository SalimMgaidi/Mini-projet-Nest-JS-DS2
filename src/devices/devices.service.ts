import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Device, DeviceGrade, DeviceStatus } from '../entities/device.entity.js';
import { CreateDeviceDto } from './dto/create-device.dto.js';

@Injectable()
export class DevicesService {
  constructor(
    @InjectRepository(Device)
    private readonly repo: Repository<Device>,
  ) {}

  async create(dto: CreateDeviceDto) {
    const existing = await this.repo.findOne({
      where: { serialNumber: dto.serialNumber },
    });
    if (existing) {
      throw new ConflictException('A device with this serial number already exists');
    }

    const device = this.repo.create({
      serialNumber: dto.serialNumber,
      brand: dto.brand,
      model: dto.model,
      status: DeviceStatus.PENDING,
      grade: dto.grade ?? DeviceGrade.NONE,
    });
    return this.repo.save(device);
  }

  findAll() {
    return this.repo.find();
  }

  async remove(id: number) {
    const device = await this.repo.findOne({ where: { id } });
    if (!device) {
      throw new NotFoundException(`Device #${id} not found`);
    }
    await this.repo.remove(device);
    return { deleted: true, id };
  }
}

