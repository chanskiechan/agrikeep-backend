import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthGuard, CurrentUser } from '../auth/auth.guard';
import type { AuthenticatedUser } from '../auth/auth.guard';
import { FarmRecordService } from '../farms/farm-record.service';
import { Farm } from './farm.entity';
import { CreateFarmDto, UpdateFarmDto } from './farm.dto';

@Controller('farms')
@UseGuards(AuthGuard)
export class FarmsController {
  private readonly records: FarmRecordService<Farm>;

  constructor(@InjectRepository(Farm) repository: Repository<Farm>) {
    this.records = new FarmRecordService(repository);
  }

  @Get()
  list(
    @CurrentUser() user: AuthenticatedUser,
    @Query('ownerId', new ParseIntPipe({ optional: true })) filterId?: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page = 1,
  ) {
    return this.records.list(user.owner, filterId, Math.max(1, page));
  }

  @Get(':id')
  get(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.records.get(user.owner, id);
  }

  @Post()
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateFarmDto) {
    return this.records.create(user.owner, dto);
  }

  @Put(':id')
  replace(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateFarmDto,
  ) {
    return this.records.update(user.owner, id, dto);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFarmDto,
  ) {
    return this.records.update(user.owner, id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.records.remove(user.owner, id);
  }
}
