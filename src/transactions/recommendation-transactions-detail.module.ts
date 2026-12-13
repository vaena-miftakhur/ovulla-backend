import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecommendationTransactionsDetail } from './entities/recommendation-transactions-detail-entity.js';
import { RecommendationTransactionsDetailController } from './recommendation-transactions-detail.controller.js';
import { RecommendationTransactionsDetailService } from './recommendation-transactions-detail.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([RecommendationTransactionsDetail])],
  controllers: [RecommendationTransactionsDetailController],
  providers: [RecommendationTransactionsDetailService],
})
export class RecommendationTransactionsDetailModule {}
