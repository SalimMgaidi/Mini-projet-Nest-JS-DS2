import {
  Column, CreateDateColumn, Entity, JoinTable, ManyToMany,
  ManyToOne, PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Device } from './device.entity.js';
import { SparePart } from './spare-part.entity.js';
import { User } from './user.entity.js';

@Entity('interventions')
export class Intervention {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  date: Date;

  @Column({ type: 'text' })
  description: string;

  @ManyToOne(() => Device, (d) => d.interventions, { nullable: false, onDelete: 'CASCADE' })
  device: Relation<Device>;

  @ManyToOne(() => User, (u) => u.interventions, { nullable: false })
  user: Relation<User>;

  @ManyToMany(() => SparePart)
  @JoinTable({ name: 'intervention_parts' })
  spareParts: Relation<SparePart[]>;
}