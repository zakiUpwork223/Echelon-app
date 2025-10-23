import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { Restaurant, User } from '@prisma/client';

@Injectable()
export class RestaurantService {
  constructor(private prismaService: PrismaService) {}

  async create(createRestaurantDto: CreateRestaurantDto, user) {
    const restaurantCreated = await this.prismaService.restaurant.create({
      data: {
        ...createRestaurantDto,
        owner: { connect: { id: user.id } },
        // Connect the restaurant to the user
      },
    });
    if (!restaurantCreated) {
      throw new BadRequestException('Restaurant not created');
    }
    return {
      message: 'Restaurant created',
      data: restaurantCreated,
    };
  }

  async getAllRestaurants() {
    return this.prismaService.restaurant.findMany({
      include: {
        owner: true, // Include the owner data
        location: true, // Include the location data
        menuItems: true, // Include the menuItems data
      },
    });
  }

  async getById(id: string) {
    const restaurantFound = await this.prismaService.restaurant.findUnique({
      where: { id },
      include: {
        owner: true, // Include the owner data
        location: true, // Include the location data
        menuItems: true, // Include the menuItems data
      },
    });
    if (!restaurantFound) {
      throw new BadRequestException('Restaurant not found');
    }
    return restaurantFound;
  }

  async getOwnerRestaurants(user: User) {
    const { id } = user;

    const ownerRestaurants = await this.prismaService.restaurant.findMany({
      where: { ownerId: id },
      include: {
        owner: true, // Include the owner data
        location: true, // Include the location data
        menuItems: true, // Include the menuItems data
      },
    });

    if (!ownerRestaurants) {
      throw new BadRequestException(
        'The restaurants have not been created yet for the logged-in user.',
      );
    }

    return {
      message: 'All restaurants of logged-in user',
      data: ownerRestaurants,
    };
  }

  async update(id: string, updateRestaurantDto: UpdateRestaurantDto) {
    try {
      const restaurantToUpdate = await this.prismaService.restaurant.findUnique(
        {
          where: { id: id },
        },
      );

      if (!restaurantToUpdate) {
        throw new BadRequestException('Restaurant not found');
      }
      const updateRestaurant = await this.prismaService.restaurant.update({
        where: { id },
        data: updateRestaurantDto,
      });

      if (!updateRestaurant) {
        throw new InternalServerErrorException('Restaurant update failed');
      }

      return {
        message: 'Restaurant updated successfully',
        data: updateRestaurant,
      };
    } catch (error) {
      throw error;
    }
  }

  async delete(id: string) {
    try {
      const deletedRestaurant = await this.prismaService.restaurant.delete({
        where: { id },
      });

      return { message: `Restaurant is deleted`, data: deletedRestaurant };
    } catch (error) {
      throw new BadRequestException('Restaurant delete failed');
    }
  }
}
