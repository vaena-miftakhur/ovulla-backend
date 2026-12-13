import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRecommendationTransactionsDetailDto } from './dto/create-recommendation-transactions-detail.dto.js';
import { RecommendationTransactionsDetail } from './entities/recommendation-transactions-detail-entity.js';

@Injectable()
export class RecommendationTransactionsDetailService {
  constructor(
    @InjectRepository(RecommendationTransactionsDetail)
    private readonly recommendationRepository: Repository<RecommendationTransactionsDetail>,
  ) {}

  findAll(): Promise<RecommendationTransactionsDetail[]> {
    return this.recommendationRepository.find({
      relations: { transaksi: true },
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<RecommendationTransactionsDetail> {
    const recommendation = await this.recommendationRepository.findOne({
      where: { id },
      relations: { transaksi: true },
    });
    if (!recommendation) {
      throw new NotFoundException(`Rekomendasi transaksi ${id} tidak ditemukan`);
    }

    return recommendation;
  }

  create(
    dto: CreateRecommendationTransactionsDetailDto,
  ): Promise<RecommendationTransactionsDetail> {
    return this.recommendationRepository.save(this.recommendationRepository.create(dto));
  }

  async update(
    id: number,
    dto: CreateRecommendationTransactionsDetailDto,
  ): Promise<RecommendationTransactionsDetail> {
    const recommendation = await this.findOne(id);
    return this.recommendationRepository.save(
      this.recommendationRepository.merge(recommendation, dto),
    );
  }

  async remove(id: number): Promise<{ message: string; deletedId: number }> {
    await this.findOne(id);
    await this.recommendationRepository.delete(id);

    return {
      message: `Rekomendasi transaksi ${id} berhasil dihapus`,
      deletedId: id,
    };
  }
}
