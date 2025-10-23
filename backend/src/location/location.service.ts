import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { Location, User } from '@prisma/client';

@Injectable()
export class LocationService {
  constructor(private prismaService: PrismaService) {}

  async create(createLocationDto: CreateLocationDto) {
    try {
      const { restaurantId, ...rest } = createLocationDto;
      const locationCreated = await this.prismaService.location.create({
        data: {
          ...rest,
          restaurant: { connect: { id: restaurantId } },
          // Connect the location to the restaurant
        },
      });
      if (!locationCreated) {
        throw new BadRequestException('Location not created');
      }
      return {
        message: 'Location created',
        data: locationCreated,
      };
    } catch (error) {
      if (error.code === 'P2002') {
        throw new BadRequestException('Invalid restaurantId provided');
      }
      throw new InternalServerErrorException('Failed to create location');
    }
  }

  async getAllLocations() {
    try {
      return this.prismaService.location.findMany({
        include: {
          restaurant: true, // Include the restaurant data
        },
      });
    } catch (error) {
      throw error;
    }
  }

  async getById(id: string) {
    try {
      const locationFound = await this.prismaService.location.findUnique({
        where: { id },
        include: {
          restaurant: true, // Include the restaurant data
        },
      });
      if (!locationFound) {
        throw new BadRequestException('Location not found');
      }
      return locationFound;
    } catch (error) {
      throw error;
    }
  }

  async getRestaurantLocation(restaurantId: string) {
    try {
      const restaurantLocation = await this.prismaService.location.findMany({
        where: { restaurantId: restaurantId },
        include: {
          restaurant: true, // Include the restaurant data
        },
      });

      if (!restaurantLocation) {
        throw new BadRequestException(
          'The Locations have not been created yet for that desired restaurant',
        );
      }

      return {
        message: 'Location of desired restaurant',
        data: restaurantLocation,
      };
    } catch (error) {
      throw error;
    }
  }

  async update(id: string, updateLocationDto: UpdateLocationDto) {
    try {
      const locationToUpdate = await this.prismaService.location.findUnique({
        where: { id: id },
      });

      if (!locationToUpdate) {
        throw new BadRequestException('Location not found');
      }
      const updateLocation = await this.prismaService.location.update({
        where: { id },
        data: updateLocationDto,
      });

      if (!updateLocation) {
        throw new InternalServerErrorException('Location update failed');
      }

      return {
        message: 'Location updated successfully',
        data: updateLocation,
      };
    } catch (error) {
      throw error;
    }
  }

  async delete(id: string) {
    try {
      const deletedLocation = await this.prismaService.location.delete({
        where: { id },
      });

      return { message: `Location is deleted`, data: deletedLocation };
    } catch (error) {
      throw new BadRequestException('Location delete failed');
    }
  }
}
