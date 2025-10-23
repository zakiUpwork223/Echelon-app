import { ApiProperty } from '@nestjs/swagger';
import { FoodCategory } from '@prisma/client';
import {
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  IsEnum,
  IsNotEmpty,
} from 'class-validator';

export class CreateMenuItemDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  image?: string;

  @ApiProperty({ enum: FoodCategory, isArray: true })
  @IsArray()
  @IsNotEmpty()
  @IsEnum(FoodCategory, { each: true })
  categories: FoodCategory[];

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  restaurantId: string;
}
