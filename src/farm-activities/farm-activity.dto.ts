import { PartialType } from '@nestjs/mapped-types';
import {
  IsInt,
  Min,
  Matches,
  IsString,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class CreateFarmActivityDto {
  @IsInt()
  @Min(1)
  farmId: number;

  @IsString()
  @Matches(/\S/)
  @MaxLength(100)
  activityName: string;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  activityDate: string;

  @IsString()
  @Matches(/\S/)
  @MaxLength(255)
  description: string;
}

export class UpdateFarmActivityDto extends PartialType(CreateFarmActivityDto, {
  skipNullProperties: false,
}) {}
