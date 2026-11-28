import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Farm } from './farm.entity';
import { FarmsController } from './farms.controller';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Farm])],
  controllers: [FarmsController],
})
export class FarmsModule {}
