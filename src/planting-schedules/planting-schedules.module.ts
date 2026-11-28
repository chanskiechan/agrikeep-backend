import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Farm } from '../farms/farm.entity';
import { PlantingSchedule } from './planting-schedule.entity';
import { PlantingSchedulesController } from './planting-schedules.controller';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([PlantingSchedule, Farm])],
  controllers: [PlantingSchedulesController],
})
export class PlantingSchedulesModule {}
