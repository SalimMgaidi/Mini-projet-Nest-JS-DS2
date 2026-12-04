import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { Intervention } from './intervention.entity.js';

export enum Role {
  ADMIN = 'ADMIN',
  TECH = 'TECH',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  username: string;

  @Column({ type: 'enum', enum: Role, default: Role.TECH })
  role: Role;

  @OneToMany(() => Intervention, (i) => i.user)
  interventions: Relation<Intervention[]>;
}