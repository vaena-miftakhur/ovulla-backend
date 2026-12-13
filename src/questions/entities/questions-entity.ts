import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'questions' })
export class Questions {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 255 })
    questions: string;

    @Column({ type: 'varchar', length: 20 })
    type: string;
}