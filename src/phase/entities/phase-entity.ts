import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'fase' })
export class Phase {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  nama_fase: string;

  @Column({ type: 'text', nullable: true })
  keterangan: string | null;
}