import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { UpdateMenuItemDto } from './dto/update-menu-item.dto';

@Injectable()
export class MenuItemService {
  constructor(private prismaService: PrismaService) {}

  async create(createMenuItemDto: CreateMenuItemDto) {
    const { restaurantId, ...rest } = createMenuItemDto;
    const menuItemCreated = await this.prismaService.menuItem.create({
      data: {
        ...rest,
        restaurant: { connect: { id: restaurantId } },
        // Connect the menuItem to the restaurant
      },
    });
    if (!menuItemCreated) {
      throw new BadRequestException('MenuItem not created');
    }
    return {
      message: 'MenuItem created',
      data: menuItemCreated,
    };
  }

  async getAllMenuItems() {
    return this.prismaService.menuItem.findMany({
      include: {
        restaurant: true, // Include the restaurant data
        cartItems: true, // Include the cartItems data
        orderItem: true, // Include the orderItem data
        variations: true, // Include the variations data
      },
    });
  }

  async getById(id: string) {
    const menuItemFound = await this.prismaService.menuItem.findUnique({
      where: { id },
      include: {
        restaurant: true, // Include the restaurant data
        cartItems: true, // Include the cartItems data
        orderItem: true, // Include the orderItem data
        variations: true, // Include the variations data
      },
    });
    if (!menuItemFound) {
      throw new BadRequestException('MenuItem not found');
    }
    return menuItemFound;
  }

  async getRestaurantMenuItems(restaurantId: string) {
    try {
      const restaurantMenuItems = await this.prismaService.menuItem.findMany({
        where: { restaurantId: restaurantId },
        include: {
          restaurant: true, // Include the restaurant data
          cartItems: true, // Include the cartItems data
          orderItem: true, // Include the orderItem data
          variations: true, // Include the variations data
        },
      });

      if (!restaurantMenuItems) {
        throw new BadRequestException(
          'The MenuItems have not been created yet for that desired restaurant',
        );
      }

      return {
        message: 'MenuItems of desired restaurant',
        data: restaurantMenuItems,
      };
    } catch (error) {
      throw error;
    }
  }

  async update(id: string, updateMenuItemDto: UpdateMenuItemDto) {
    try {
      const menuItemToUpdate = await this.prismaService.menuItem.findUnique({
        where: { id: id },
      });

      if (!menuItemToUpdate) {
        throw new BadRequestException('MenuItem not found');
      }
      const updateMenuItem = await this.prismaService.menuItem.update({
        where: { id },
        data: updateMenuItemDto,
      });

      if (!updateMenuItem) {
        throw new InternalServerErrorException('MenuItem update failed');
      }

      return {
        message: 'MenuItem updated successfully',
        data: updateMenuItem,
      };
    } catch (error) {
      throw error;
    }
  }

  async delete(id: string) {
    try {
      const deletedMenuItem = await this.prismaService.menuItem.delete({
        where: { id },
      });

      return { message: `MenuItem is deleted`, data: deletedMenuItem };
    } catch (error) {
      throw new BadRequestException('MenuItem delete failed');
    }
  }
}
