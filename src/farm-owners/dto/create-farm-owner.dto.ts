import {
  IsString,
  IsNotEmpty,
  IsEmail,
  MinLength,
  MaxLength,
  IsByteLength,
} from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateFarmOwnerDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  fullName: string;

  @IsEmail()
  @MaxLength(100)
  email: string;

  @IsString()
  @MinLength(8)
  @IsByteLength(8, 72)
  password: string;
}

export class UpdateFarmOwnerDto extends PartialType(CreateFarmOwnerDto, {
  skipNullProperties: false,
}) {}
