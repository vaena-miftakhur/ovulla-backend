import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTransactionsDto } from './dto/create-transactions.dto.js';
import { Transactions } from './entities/transactions-entity.js';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transactions)
    private readonly transactionsRepository: Repository<Transactions>,
  ) {}

  findAll(): Promise<Transactions[]> {
    return this.transactionsRepository.find({
      relations: { user: true, mode: true, details: { pertanyaan: true }, recommendations: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Transactions> {
    const transaction = await this.transactionsRepository.findOne({
      where: { id },
      relations: { user: true, mode: true, details: { pertanyaan: true }, recommendations: true },
    });
    if (!transaction) {
      throw new NotFoundException(`Transaksi ${id} tidak ditemukan`);
    }

    return transaction;
  }

  create(dto: CreateTransactionsDto): Promise<Transactions> {
    return this.transactionsRepository.save(this.transactionsRepository.create(dto));
  }

  async update(id: string, dto: CreateTransactionsDto): Promise<Transactions> {
    const transaction = await this.findOne(id);
    return this.transactionsRepository.save(
      this.transactionsRepository.merge(transaction, dto),
    );
  }

  async remove(id: string): Promise<{ message: string; deletedId: string }> {
    await this.findOne(id);
    await this.transactionsRepository.delete(id);

    return {
      message: `Transaksi ${id} berhasil dihapus`,
      deletedId: id,
    };
  }
}
