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

export class CreateExpenseDto {
  @IsInt()
  @Min(1)
  farmId: number;

  @IsString()
  @Matches(/\S/)
  @MaxLength(100)
  expenseType: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(9999999999.99)
  amount: number;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  expenseDate: string;
}

export class UpdateExpenseDto extends PartialType(CreateExpenseDto, {
  skipNullProperties: false,
}) {}
