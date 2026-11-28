import {
  Injectable,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { FarmOwner } from './farm-owner.entity';
import {
  CreateFarmOwnerDto,
  UpdateFarmOwnerDto,
} from './dto/create-farm-owner.dto';
import { deleteRecord } from '../farms/farm-record.service';

@Injectable()
export class FarmOwnersService {
  constructor(
    @InjectRepository(FarmOwner)
    private readonly farmOwnersRepository: Repository<FarmOwner>,
  ) {}

  async create(dto: CreateFarmOwnerDto) {
    const email = dto.email.trim().toLowerCase();

    const existingOwner = await this.farmOwnersRepository.findOne({
      where: { email },
    });

    if (existingOwner) {
      throw new ConflictException('Email already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);

    const farmOwner = this.farmOwnersRepository.create({
      fullName: dto.fullName,
      email,
      passwordHash,
      role: 'farm-owner',
      isActive: true,
    });

    const savedOwner = await this.save(farmOwner);

    return {
      message: 'Farm owner created successfully',
      ownerId: savedOwner.ownerId,
      fullName: savedOwner.fullName,
      email: savedOwner.email,
      role: savedOwner.role,
      isActive: savedOwner.isActive,
    };
  }

  private async save(owner: FarmOwner) {
    try {
      return await this.farmOwnersRepository.save(owner);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        error.driverError.code === 'ER_DUP_ENTRY'
      ) {
        throw new ConflictException('Email already exists');
      }
      throw error;
    }
  }

  list(user: FarmOwner) {
    if (user.role !== 'admin') throw new ForbiddenException();
    return this.farmOwnersRepository.find({ order: { ownerId: 'ASC' } });
  }

  async get(user: FarmOwner, ownerId: number) {
    if (user.role !== 'admin' && user.ownerId !== ownerId)
      throw new ForbiddenException();
    const owner = await this.farmOwnersRepository.findOneBy({ ownerId });
    if (!owner) throw new NotFoundException('Farm owner not found');
    return owner;
  }

  async update(user: FarmOwner, ownerId: number, dto: UpdateFarmOwnerDto) {
    const owner = await this.get(user, ownerId);
    if (dto.fullName !== undefined) owner.fullName = dto.fullName;
    if (dto.email !== undefined) owner.email = dto.email.trim().toLowerCase();
    if (dto.password !== undefined)
      owner.passwordHash = await bcrypt.hash(dto.password, 12);
    await this.save(owner);
    return this.get(user, ownerId);
  }

  async remove(user: FarmOwner, ownerId: number) {
    await this.get(user, ownerId);
    await deleteRecord(this.farmOwnersRepository.delete(ownerId));
  }
}
