import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Users } from "../../users/entities/users-entity.js";
import { Modes } from "../../modes/entities/modes-entity.js";
import { TransactionsDetail } from "./transactions-detail-entity.js";
import { RecommendationTransactionsDetail } from "./recommendation-transactions-detail-entity.js";

@Entity({ name: 'transactions' })
export class Transactions {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    user_id: string;

    @Column({ type: 'int' })
    mode_id: number;

    @Column({ type: 'date' })
    tanggal_transaksi: string;

    @Column({ type: 'date' })
    tanggal_terakhir: string;

    @Column({ type: 'varchar', length: 20 })
    siklus: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => Users, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: Users;

    @ManyToOne(() => Modes)
    @JoinColumn({ name: 'mode_id' })
    mode: Modes;

    @OneToMany(() => TransactionsDetail, (detail) => detail.transaksi)
    details: TransactionsDetail[];

    @OneToMany(
        () => RecommendationTransactionsDetail,
        (recommendation) => recommendation.transaksi,
    )
    recommendations: RecommendationTransactionsDetail[];
}