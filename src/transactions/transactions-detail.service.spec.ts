import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { vi } from 'vitest';
import { TransactionsDetail } from './entities/transactions-detail-entity.js';
import { TransactionsDetailService } from './transactions-detail.service.js';

describe('TransactionsDetailService', () => {
  let service: TransactionsDetailService;
  const transactionsDetailRepository = {
    findOneBy: vi.fn(),
  };

  beforeEach(async () => {
    transactionsDetailRepository.findOneBy.mockReset().mockResolvedValue(null);
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransactionsDetailService,
        {
          provide: getRepositoryToken(TransactionsDetail),
          useValue: transactionsDetailRepository,
        },
      ],
    }).compile();

    service = module.get<TransactionsDetailService>(TransactionsDetailService);
  });

  it('throws NotFoundException when a detail does not exist', async () => {
    await expect(service.findOne(404)).rejects.toBeInstanceOf(NotFoundException);
  });
});
