import { PartialType } from '@nestjs/mapped-types';
import {
  IsInt,
  Min,
  Matches,
  IsString,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class CreatePlantingScheduleDto {
  @IsInt()
  @Min(1)
  farmId: number;

  @IsString()
  @Matches(/\S/)
  @MaxLength(100)
  cropName: string;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  plantingDate: string;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  expectedHarvestDate: string;
}

export class UpdatePlantingScheduleDto extends PartialType(
  CreatePlantingScheduleDto,
  { skipNullProperties: false },
) {}
