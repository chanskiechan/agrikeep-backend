import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FarmOwnersController } from './farm-owners.controller';
import { FarmOwnersService } from './farm-owners.service';
import { FarmOwner } from './farm-owner.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([FarmOwner])],
  controllers: [FarmOwnersController],
  providers: [FarmOwnersService],
  exports: [FarmOwnersService],
})
export class FarmOwnersModule {}
