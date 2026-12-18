import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Users } from '../../users/entities/users-entity.js';

@Entity({ name: 'phase' })
export class Phase {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  nama_fase: string;

  @Column({ type: 'text', nullable: true })
  keterangan: string | null;

  @OneToMany(() => Users, (user) => user.phase)
  users: Users[];
}