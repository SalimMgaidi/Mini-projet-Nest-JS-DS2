import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { describe, expect, it, beforeEach, vi } from 'vitest';
import { SparePart } from '../entities/spare-part.entity.js';
import { PartsService } from './parts.service.js';

describe('PartsService', () => {
  let service: PartsService;
  const mockRepo = {
    create: vi.fn((dto) => ({ id: 1, ...dto })),
    save: vi.fn(async (part) => part),
    find: vi.fn(async () => []),
    findOne: vi.fn(),
    remove: vi.fn(async (part) => part),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PartsService,
        { provide: getRepositoryToken(SparePart), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<PartsService>(PartsService);
  });

  it('should create a spare part', async () => {
    const result = await service.create({
      name: 'OLED Screen',
      stock: 10,
      price: 150,
    });
    expect(result).toEqual({
      id: 1,
      name: 'OLED Screen',
      stock: 10,
      price: 150,
    });
  });

  it('should throw NotFoundException when part does not exist', async () => {
    mockRepo.findOne.mockResolvedValue(null);
    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });
});

