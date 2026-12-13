import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTransactionsDetailDto } from './dto/create-transactions-detail.dto.js';
import { TransactionsDetail } from './entities/transactions-detail-entity.js';

@Injectable()
export class TransactionsDetailService {
  constructor(
    @InjectRepository(TransactionsDetail)
    private readonly transactionsDetailRepository: Repository<TransactionsDetail>,
  ) {}

  findAll(): Promise<TransactionsDetail[]> {
    return this.transactionsDetailRepository.find({
      relations: { transaksi: true, pertanyaan: true },
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<TransactionsDetail> {
    const detail = await this.transactionsDetailRepository.findOne({
      where: { id },
      relations: { transaksi: true, pertanyaan: true },
    });
    if (!detail) {
      throw new NotFoundException(`Detail transaksi ${id} tidak ditemukan`);
    }

    return detail;
  }

  create(dto: CreateTransactionsDetailDto): Promise<TransactionsDetail> {
    return this.transactionsDetailRepository.save(
      this.transactionsDetailRepository.create(dto),
    );
  }

  async update(id: number, dto: CreateTransactionsDetailDto): Promise<TransactionsDetail> {
    const detail = await this.findOne(id);
    return this.transactionsDetailRepository.save(
      this.transactionsDetailRepository.merge(detail, dto),
    );
  }

  async remove(id: number): Promise<{ message: string; deletedId: number }> {
    await this.findOne(id);
    await this.transactionsDetailRepository.delete(id);

    return {
      message: `Detail transaksi ${id} berhasil dihapus`,
      deletedId: id,
    };
  }
}
