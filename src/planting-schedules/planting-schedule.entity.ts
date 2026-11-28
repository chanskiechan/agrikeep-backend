import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Farm } from '../farms/farm.entity';

@Entity('planting_schedules')
export class PlantingSchedule {
  @PrimaryGeneratedColumn()
  scheduleId: number;

  @Column()
  farmId: number;

  @ManyToOne(() => Farm, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'farmId' })
  farm: Farm;

  @Column({ length: 100 })
  cropName: string;

  @Column({ type: 'date' })
  plantingDate: string;

  @Column({ type: 'date' })
  expectedHarvestDate: string;
}
