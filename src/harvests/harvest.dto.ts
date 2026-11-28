import { PartialType } from '@nestjs/mapped-types';
import {
  IsInt,
  Min,
  Matches,
  IsString,
  MaxLength,
  IsDateString,
  IsNumber,
  Max,
} from 'class-validator';

export class CreateHarvestDto {
  @IsInt()
  @Min(1)
  farmId: number;

  @IsString()
  @Matches(/\S/)
  @MaxLength(100)
  cropName: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(9999999999.99)
  quantity: number;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  harvestDate: string;
}

export class UpdateHarvestDto extends PartialType(CreateHarvestDto, {
  skipNullProperties: false,
}) {}
