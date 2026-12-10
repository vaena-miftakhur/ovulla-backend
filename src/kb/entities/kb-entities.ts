import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'kb' })
export class Kb {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 100 })
    kategori: string;

    @Column({ type: 'varchar', length: 100 })
    periode: string;
}
