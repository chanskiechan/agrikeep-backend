import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Farm } from '../farms/farm.entity';

@Entity('harvests')
export class Harvest {
  @PrimaryGeneratedColumn()
  harvestId: number;

  @Column()
  farmId: number;

  @ManyToOne(() => Farm, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'farmId' })
  farm: Farm;

  @Column({ length: 100 })
  cropName: string;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => Number(value),
    },
  })
  quantity: number;

  @Column({ type: 'date' })
  harvestDate: string;
}
