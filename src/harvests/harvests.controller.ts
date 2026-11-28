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
import { Farm } from '../farms/farm.entity';
import { FarmRecordService } from '../farms/farm-record.service';
import { Harvest } from './harvest.entity';
import { CreateHarvestDto, UpdateHarvestDto } from './harvest.dto';

@Controller('harvests')
@UseGuards(AuthGuard)
export class HarvestsController {
  private readonly records: FarmRecordService<Harvest>;

  constructor(
    @InjectRepository(Harvest) repository: Repository<Harvest>,
    @InjectRepository(Farm) farms: Repository<Farm>,
  ) {
    this.records = new FarmRecordService(repository, farms);
  }

  @Get()
  list(
    @CurrentUser() user: AuthenticatedUser,
    @Query('farmId', new ParseIntPipe({ optional: true })) filterId?: number,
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
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateHarvestDto,
  ) {
    return this.records.create(user.owner, dto);
  }

  @Put(':id')
  replace(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateHarvestDto,
  ) {
    return this.records.update(user.owner, id, dto);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateHarvestDto,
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
