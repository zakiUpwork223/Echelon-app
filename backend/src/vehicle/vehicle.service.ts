import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { User } from '@prisma/client';

@Injectable()
export class VehicleService {
  constructor(private prismaService: PrismaService) {}

  async create(createVehicleDto: CreateVehicleDto, user) {
    const vehicleCreated = await this.prismaService.vehicle.create({
      data: {
        ...createVehicleDto,
        vehicleOwner: { connect: { id: user.id } },
        // Connect the vehicle to the user
      },
    });
    if (!vehicleCreated) {
      throw new BadRequestException('Vehicle not created');
    }
    return {
      message: 'Vehicle created',
      data: vehicleCreated,
    };
  }

  async getAllVehicles() {
    return this.prismaService.vehicle.findMany({
      include: {
        vehicleOwner: true, // Include the vehicleOwner data
      },
    });
  }

  async getById(id: string) {
    const vehicleFound = await this.prismaService.vehicle.findUnique({
      where: { id },
      include: {
        vehicleOwner: true, // Include the vehicleOwner data
      },
    });
    if (!vehicleFound) {
      throw new BadRequestException('Vehicle not found');
    }
    return vehicleFound;
  }

  async getOwnerVehicle(user: User) {
    const { id } = user;

    const ownervehicle = await this.prismaService.vehicle.findMany({
      where: { userId: id },
      include: {
        vehicleOwner: true, // Include the vehicleOwner data
      },
    });

    if (!ownervehicle) {
      throw new BadRequestException(
        'The vehicle have not been created yet for the logged-in user.',
      );
    }

    return {
      message: 'Vehicle of logged-in user',
      data: ownervehicle,
    };
  }

  async update(id: string, updateVehicleDto: UpdateVehicleDto) {
    try {
      const vehicleToUpdate = await this.prismaService.vehicle.findUnique({
        where: { id: id },
      });

      if (!vehicleToUpdate) {
        throw new BadRequestException('Vehicle not found');
      }
      const updateVehicle = await this.prismaService.vehicle.update({
        where: { id },
        data: updateVehicleDto,
      });

      if (!updateVehicle) {
        throw new InternalServerErrorException('Vehicle update failed');
      }

      return {
        message: 'Vehicle updated successfully',
        data: updateVehicle,
      };
    } catch (error) {
      throw error;
    }
  }

  async delete(id: string) {
    try {
      const deletedVehicle = await this.prismaService.vehicle.delete({
        where: { id },
      });

      return { message: `Vehicle is deleted`, data: deletedVehicle };
    } catch (error) {
      throw new BadRequestException('Vehicle delete failed');
    }
  }
}
