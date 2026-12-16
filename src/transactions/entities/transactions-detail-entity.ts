import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Questions } from '../../questions/entities/questions-entity.js';
import { Transactions } from './transactions-entity.js';

@Entity({ name: 'detail_transaksi' })
export class TransactionsDetail {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'uuid' })
  transaksi_id: string;

  @Column({ type: 'int' })
  pertanyaan_id: number;

  @Column({ type: 'text' })
  jawaban: string;

  @ManyToOne(() => Transactions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'transaksi_id' })
  transaksi: Relation<Transactions>;

  @ManyToOne(() => Questions)
  @JoinColumn({ name: 'pertanyaan_id' })
  pertanyaan: Relation<Questions>;
}