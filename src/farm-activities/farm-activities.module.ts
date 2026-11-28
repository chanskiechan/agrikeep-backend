import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Farm } from '../farms/farm.entity';
import { FarmActivity } from './farm-activity.entity';
import { FarmActivitiesController } from './farm-activities.controller';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([FarmActivity, Farm])],
  controllers: [FarmActivitiesController],
})
export class FarmActivitiesModule {}
