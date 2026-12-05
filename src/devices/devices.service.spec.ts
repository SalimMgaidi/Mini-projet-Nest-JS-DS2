import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { describe, expect, it, beforeEach, vi } from 'vitest';
import { Device, DeviceGrade, DeviceStatus } from '../entities/device.entity.js';
import { DevicesService } from './devices.service.js';

describe('DevicesService', () => {
  let service: DevicesService;
  const mockRepo = {
    findOne: vi.fn(),
    create: vi.fn((dto) => ({ id: 1, ...dto })),
    save: vi.fn(async (device) => device),
    find: vi.fn(async () => []),
    remove: vi.fn(async (device) => device),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DevicesService,
        { provide: getRepositoryToken(Device), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<DevicesService>(DevicesService);
  });

  it('should register a device with default PENDING status and NONE grade', async () => {
    mockRepo.findOne.mockResolvedValue(null);
    const result = await service.create({
      serialNumber: 'IPHONE123',
      brand: 'Apple',
      model: 'iPhone 13',
    });

    expect(result.status).toBe(DeviceStatus.PENDING);
    expect(result.grade).toBe(DeviceGrade.NONE);
    expect(result.serialNumber).toBe('IPHONE123');
  });

  it('should throw ConflictException for duplicate serialNumber', async () => {
    mockRepo.findOne.mockResolvedValue({ id: 1, serialNumber: 'IPHONE123' });

    await expect(
      service.create({
        serialNumber: 'IPHONE123',
        brand: 'Apple',
        model: 'iPhone 13',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('should throw NotFoundException when deleting non-existent device', async () => {
    mockRepo.findOne.mockResolvedValue(null);
    await expect(service.remove(999)).rejects.toThrow(NotFoundException);
  });
});

