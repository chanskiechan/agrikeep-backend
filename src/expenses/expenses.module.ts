import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Farm } from '../farms/farm.entity';
import { Expense } from './expense.entity';
import { ExpensesController } from './expenses.controller';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Expense, Farm])],
  controllers: [ExpensesController],
})
export class ExpensesModule {}
