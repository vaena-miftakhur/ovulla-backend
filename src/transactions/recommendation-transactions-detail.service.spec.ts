import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { vi } from 'vitest';
import { RecommendationTransactionsDetail } from './entities/recommendation-transactions-detail-entity.js';
import { RecommendationTransactionsDetailService } from './recommendation-transactions-detail.service.js';

describe('RecommendationTransactionsDetailService', () => {
  let service: RecommendationTransactionsDetailService;
  const recommendationRepository = {
    findOneBy: vi.fn(),
  };

  beforeEach(async () => {
    recommendationRepository.findOneBy.mockReset().mockResolvedValue(null);
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RecommendationTransactionsDetailService,
        {
          provide: getRepositoryToken(RecommendationTransactionsDetail),
          useValue: recommendationRepository,
        },
      ],
    }).compile();

    service = module.get<RecommendationTransactionsDetailService>(
      RecommendationTransactionsDetailService,
    );
  });

  it('throws NotFoundException when a recommendation does not exist', async () => {
    await expect(service.findOne(404)).rejects.toBeInstanceOf(NotFoundException);
  });
});
