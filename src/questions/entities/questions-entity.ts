import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { TransactionsDetail } from "../../transactions/entities/transactions-detail-entity.js";

@Entity({ name: 'questions' })
export class Questions {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 255 })
    questions: string;

    @Column({ type: 'varchar', length: 20 })
    type: string;

    @OneToMany(() => TransactionsDetail, (detail) => detail.pertanyaan)
    transactionDetails: TransactionsDetail[];
}