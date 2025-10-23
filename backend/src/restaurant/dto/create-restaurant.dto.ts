import { ApiProperty } from '@nestjs/swagger';
import { FoodCategory, RestaurantStatus } from '@prisma/client';

import {
  IsNotEmpty,
  IsString,
  IsArray,
  IsNumber,
  IsOptional,
  IsEnum,
} from 'class-validator';

export class CreateRestaurantDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({ enum: FoodCategory, isArray: true })
  @IsArray()
  @IsNotEmpty()
  @IsEnum(FoodCategory, { each: true })
  cuisineType: FoodCategory[];

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  contactNumber: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  image?: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  deliveryCharges: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  openingTime: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  closingTime: string;

  @IsOptional()
  @ApiProperty()
  @IsEnum(RestaurantStatus)
  status: RestaurantStatus;
}
