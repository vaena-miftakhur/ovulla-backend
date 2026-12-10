import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'modes' })
export class Modes {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 100, unique: true })
    jenis: string;
}