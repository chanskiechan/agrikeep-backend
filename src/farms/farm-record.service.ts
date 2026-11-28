import {
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import {
  DeepPartial,
  FindOptionsWhere,
  ObjectLiteral,
  QueryFailedError,
  Repository,
} from 'typeorm';
import { FarmOwner } from '../farm-owners/farm-owner.entity';

export async function deleteRecord(action: Promise<unknown>) {
  try {
    await action;
  } catch (error) {
    if (
      error instanceof QueryFailedError &&
      error.driverError.code === 'ER_ROW_IS_REFERENCED_2'
    ) {
      throw new ConflictException('Delete the related records first');
    }
    throw error;
  }
}

export class FarmRecordService<Rec extends ObjectLiteral> {
  constructor(
    private readonly records: Repository<Rec>,
    private readonly farms?: Repository<ObjectLiteral>,
  ) {}

  private get primaryKey() {
    return this.records.metadata.primaryColumns[0].propertyName;
  }

  private scope(user: FarmOwner) {
    const query = this.records.createQueryBuilder('record');
    if (user.role === 'admin') return query;
    if (this.farms) {
      return query.innerJoin('record.farm', 'farm', 'farm.ownerId = :ownerId', {
        ownerId: user.ownerId,
      });
    }
    return query.where('record.ownerId = :ownerId', { ownerId: user.ownerId });
  }

  list(user: FarmOwner, filterId?: number, page = 1) {
    const query = this.scope(user);
    if (filterId !== undefined) {
      query.andWhere(
        this.farms ? 'record.farmId = :filterId' : 'record.ownerId = :filterId',
        { filterId },
      );
    }
    return query
      .orderBy(`record.${this.primaryKey}`, 'ASC')
      .skip((page - 1) * 50)
      .take(50)
      .getMany();
  }

  async get(user: FarmOwner, id: number) {
    const item = await this.scope(user)
      .andWhere(`record.${this.primaryKey} = :id`, { id })
      .getOne();
    if (!item) {
      if (
        await this.records.existsBy({
          [this.primaryKey]: id,
        } as FindOptionsWhere<Rec>)
      )
        throw new ForbiddenException();
      throw new NotFoundException('Record not found');
    }
    return item;
  }

  private async checkParent(
    user: FarmOwner,
    fields: { farmId?: number; ownerId?: number },
  ) {
    if (this.farms && fields.farmId !== undefined) {
      const farm = await this.farms.findOneBy({ farmId: fields.farmId });
      if (!farm) throw new NotFoundException('Farm not found');
      if (user.role !== 'admin' && farm.ownerId !== user.ownerId)
        throw new ForbiddenException();
    }
    if (
      !this.farms &&
      fields.ownerId !== undefined &&
      fields.ownerId !== user.ownerId &&
      user.role !== 'admin'
    ) {
      throw new ForbiddenException();
    }
  }

  async create(
    user: FarmOwner,
    dto: DeepPartial<Rec> & { farmId?: number; ownerId?: number },
  ) {
    await this.checkParent(user, dto);
    const record = this.records.create(dto);
    if (!this.farms) {
      Object.assign(record, { ownerId: dto.ownerId ?? user.ownerId });
    }
    return this.records.save(record);
  }

  async update(
    user: FarmOwner,
    id: number,
    dto: DeepPartial<Rec> & { farmId?: number; ownerId?: number },
  ) {
    const item = await this.get(user, id);
    if (
      !this.farms &&
      dto.ownerId !== undefined &&
      dto.ownerId !== item.ownerId
    ) {
      throw new ConflictException('Farm ownership cannot be changed');
    }
    await this.checkParent(user, dto);
    if (Object.keys(dto).length > 0) {
      await this.records.update(
        this.writeCriteria(item, id),
        dto as Parameters<Repository<Rec>['update']>[1],
      );
    }
    return this.get(user, id);
  }

  async remove(user: FarmOwner, id: number) {
    const item = await this.get(user, id);
    await deleteRecord(this.records.delete(this.writeCriteria(item, id)));
  }

  private writeCriteria(item: Rec, id: number) {
    const parentKey = this.farms ? 'farmId' : 'ownerId';
    return {
      [this.primaryKey]: id,
      [parentKey]: item[parentKey],
    } as FindOptionsWhere<Rec>;
  }
}
