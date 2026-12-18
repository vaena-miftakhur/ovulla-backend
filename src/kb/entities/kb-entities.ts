import {
    Column,
    Entity,
    JoinColumn,
    JoinTable,
    ManyToMany,
    ManyToOne,
    PrimaryGeneratedColumn,
} from "typeorm";
import { Administrators } from "../../administrators/entities/administrators-entity.js";
import { Users } from "../../users/entities/users-entity.js";

@Entity({ name: 'kb' })
export class Kb {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 100 })
    kategori: string;

    @Column({ type: 'varchar', length: 100 })
    periode: string;

    @ManyToOne(() => Administrators, (administrator) => administrator.kb, {
        nullable: true,
        onDelete: 'SET NULL',
    })
    @JoinColumn({ name: 'administrator_id' })
    administrator: Administrators | null;

    @ManyToMany(() => Users, (user) => user.kb)
    @JoinTable({
        name: 'users_kb',
        joinColumn: { name: 'kb_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'user_id', referencedColumnName: 'id' },
    })
    users: Users[];
}
