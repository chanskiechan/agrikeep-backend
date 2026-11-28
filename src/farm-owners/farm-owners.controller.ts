import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard, CurrentUser } from '../auth/auth.guard';
import type { AuthenticatedUser } from '../auth/auth.guard';
import {
  CreateFarmOwnerDto,
  UpdateFarmOwnerDto,
} from './dto/create-farm-owner.dto';
import { FarmOwnersService } from './farm-owners.service';

@Controller('farm-owners')
export class FarmOwnersController {
  constructor(private readonly farmOwnersService: FarmOwnersService) {}

  @Post()
  create(@Body() dto: CreateFarmOwnerDto) {
    return this.farmOwnersService.create(dto);
  }

  @Get()
  @UseGuards(AuthGuard)
  list(@CurrentUser() user: AuthenticatedUser) {
    return this.farmOwnersService.list(user.owner);
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  get(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.farmOwnersService.get(user.owner, id);
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  replace(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateFarmOwnerDto,
  ) {
    return this.farmOwnersService.update(user.owner, id, dto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFarmOwnerDto,
  ) {
    return this.farmOwnersService.update(user.owner, id, dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @HttpCode(204)
  remove(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.farmOwnersService.remove(user.owner, id);
  }
}
