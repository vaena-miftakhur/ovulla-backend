import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'category_story' })
export class CategoryStory {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 100, unique: true })
    category_name: string;
}