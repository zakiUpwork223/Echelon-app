import {
  IsString,
  IsOptional,
  IsEnum,
  IsUUID,
  IsNotEmpty,
} from 'class-validator';
import { VariationType } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class CreateItemVariationDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  value: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(VariationType)
  type: VariationType;

  @ApiProperty()
  @IsOptional()
  @IsString()
  menuItemId?: string;
}
