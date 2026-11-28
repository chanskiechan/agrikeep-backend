import { PartialType } from '@nestjs/mapped-types';
import {
  IsInt,
  Min,
  Matches,
  IsString,
  MaxLength,
  ValidateIf,
} from 'class-validator';

export class CreateFarmDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(1)
  ownerId?: number;

  @IsString()
  @Matches(/\S/)
  @MaxLength(100)
  farmName: string;

  @IsString()
  @Matches(/\S/)
  @MaxLength(150)
  location: string;
}

export class UpdateFarmDto extends PartialType(CreateFarmDto, {
  skipNullProperties: false,
}) {}
