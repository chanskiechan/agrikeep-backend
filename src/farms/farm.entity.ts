import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { FarmOwner } from '../farm-owners/farm-owner.entity';

@Entity('farms')
export class Farm {
  @PrimaryGeneratedColumn()
  farmId: number;

  @Column()
  ownerId: number;

  @ManyToOne(() => FarmOwner, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'ownerId' })
  owner: FarmOwner;

  @Column({ length: 100 })
  farmName: string;

  @Column({ length: 150 })
  location: string;
}
