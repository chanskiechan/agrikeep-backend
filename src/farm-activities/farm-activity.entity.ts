import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Farm } from '../farms/farm.entity';

@Entity('farm_activities')
export class FarmActivity {
  @PrimaryGeneratedColumn()
  activityId: number;

  @Column()
  farmId: number;

  @ManyToOne(() => Farm, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'farmId' })
  farm: Farm;

  @Column({ length: 100 })
  activityName: string;

  @Column({ type: 'date' })
  activityDate: string;

  @Column({ length: 255 })
  description: string;
}
