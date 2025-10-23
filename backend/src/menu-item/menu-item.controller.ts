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
import { MenuItemService } from './menu-item.service';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { UpdateMenuItemDto } from './dto/update-menu-item.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from '@prisma/client';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';

@UseGuards(JwtGuard)
@Controller('menuItem')
export class MenuItemController {
  constructor(private readonly menuItemService: MenuItemService) {}

  @Post('createNewMenuItem')
  async create(@Body() createMenuItemDto: CreateMenuItemDto) {
    return this.menuItemService.create(createMenuItemDto);
  }

  @Get('getAllMenuItems')
  async findAll() {
    return this.menuItemService.getAllMenuItems();
  }

  @Get('getMenuItemById/:id')
  async findOne(@Param('id') id: string) {
    return this.menuItemService.getById(id);
  }

  @Get('getRestaurantMenuItems/:restaurantId')
  async findRestaurantMenuItems(@Param('restaurantId') restaurantId: string) {
    return this.menuItemService.getRestaurantMenuItems(restaurantId);
  }

  @Put('updateMenuItemById/:id')
  async update(
    @Param('id') id: string,
    @Body() updateMenuItemDto: UpdateMenuItemDto,
  ) {
    return this.menuItemService.update(id, updateMenuItemDto);
  }

  @Delete('deleteMenuItemById/:id')
  async remove(@Param('id') id: string) {
    return this.menuItemService.delete(id);
  }
}
