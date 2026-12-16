import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Transactions } from './transactions-entity.js';

@Entity({ name: 'recommendation_transactions_detail' })
export class RecommendationTransactionsDetail {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'uuid' })
  transaksi_id: string;

  @Column({ type: 'text' })
  rekomendasi: string;

  @ManyToOne(() => Transactions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'transaksi_id' })
  transaksi: Relation<Transactions>;
}