import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ItemVariationService } from './item-variation.service';
import { CreateItemVariationDto } from './dto/create-item-variation.dto';
import { UpdateItemVariationDto } from './dto/update-item-variation.dto';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from '@prisma/client';

@UseGuards(JwtGuard)
@Controller('itemVariation')
export class ItemVariationController {
  constructor(
    private readonly itemVariationService: ItemVariationService,
  ) {}

  @Post('createNewItemVariation')
  async create(@Body() createItemVariationDto: CreateItemVariationDto) {
    return this.itemVariationService.create(createItemVariationDto);
  }

  @Get('getAllItemVariations')
  async findAll() {
    return this.itemVariationService.getAllItemVariations();
  }

  @Get('getItemVariationById/:id')
  async findOne(@Param('id') id: string) {
    return this.itemVariationService.getById(id);
  }

  @Put('updateItemVariationById/:id')
  async update(
    @Param('id') id: string,
    @Body() updateItemVariationDto: UpdateItemVariationDto,
  ) {
    return this.itemVariationService.update(id, updateItemVariationDto);
  }

  @Delete('deleteItemVariationById/:id')
  async remove(@Param('id') id: string) {
    return this.itemVariationService.delete(id);
  }
}
