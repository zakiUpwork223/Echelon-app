import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { User } from '@prisma/client';

@Injectable()
export class AddressService {
  constructor(private prismaService: PrismaService) {}

  async create(createAddressDto: CreateAddressDto, user) {
    const addressCreated = await this.prismaService.address.create({
      data: {
        ...createAddressDto,
        user: { connect: { id: user.id } },
        // Connect the addreess to the user,before curly bracket user is attribute of Address table which have the detail for referencing table and and in which attribute we have to save the value of user table, and 'user.id is the id of User table'
      },
    });
    if (!addressCreated) {
      throw new BadRequestException('Address not created');
    }
    return {
      message: 'Address created',
      data: addressCreated,
    };
  }

  async getAllAddresses() {
    try {
      return this.prismaService.address.findMany({
        include: {
          user: true, // Include the user data
        },
      });
    } catch (error) {
      throw error;
    }
  }

  async getById(id: string) {
    const addreessFound = await this.prismaService.address.findUnique({
      where: { id },
      include: {
        user: true, // Include the user data
      },
    });
    if (!addreessFound) {
      throw new BadRequestException('Address not found');
    }
    return addreessFound;
  }

  async getUserAddresses(user: User) {
    const { id } = user;

    const userAddresses = await this.prismaService.address.findMany({
      where: { userId: id },
      include: {
        user: true, // Include the user data
      },
    });

    if (!userAddresses) {
      throw new BadRequestException(
        'The address has not been created yet for the logged-in user.',
      );
    }

    return { message: 'All addresses of logined user', data: userAddresses };
  }

  async update(id: string, updateAddressDto: UpdateAddressDto) {
    try {
      const addressToUpdate = await this.prismaService.address.findUnique({
        where: { id: id },
      });

      if (!addressToUpdate) {
        throw new BadRequestException('Address not found');
      }
      const updateAddress = await this.prismaService.address.update({
        where: { id },
        data: updateAddressDto, // Use updateAddressDto as the data parameter
      });

      if (!updateAddress) {
        throw new InternalServerErrorException('Address update failed');
      }

      return {
        message: 'Address updated successfully',
        data: updateAddress,
      };
    } catch (error) {
      throw error;
    }
  }

  async delete(id: string) {
    try {
      const deletedAddress = await this.prismaService.address.delete({
        where: { id },
      });

      return { message: `Address is deleted`, data: deletedAddress };
    } catch (error) {
      throw new BadRequestException('Address delete failed');
    }
  }
}
