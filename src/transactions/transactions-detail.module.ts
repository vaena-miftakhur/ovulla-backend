import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransactionsDetail } from './entities/transactions-detail-entity.js';
import { TransactionsDetailController } from './transactions-detail.controller.js';
import { TransactionsDetailService } from './transactions-detail.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([TransactionsDetail])],
  controllers: [TransactionsDetailController],
  providers: [TransactionsDetailService],
})
export class TransactionsDetailModule {}
