import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Farm } from '../farms/farm.entity';

@Entity('expenses')
export class Expense {
  @PrimaryGeneratedColumn()
  expenseId: number;

  @Column()
  farmId: number;

  @ManyToOne(() => Farm, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'farmId' })
  farm: Farm;

  @Column({ length: 100 })
  expenseType: string;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => Number(value),
    },
  })
  amount: number;

  @Column({ type: 'date' })
  expenseDate: string;
}
