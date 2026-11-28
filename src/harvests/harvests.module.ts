import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Farm } from '../farms/farm.entity';
import { Harvest } from './harvest.entity';
import { HarvestsController } from './harvests.controller';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Harvest, Farm])],
  controllers: [HarvestsController],
})
export class HarvestsModule {}
