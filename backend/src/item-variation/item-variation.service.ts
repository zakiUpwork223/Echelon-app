import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateItemVariationDto } from './dto/create-item-variation.dto';
import { UpdateItemVariationDto } from './dto/update-item-variation.dto';
import { User } from '@prisma/client';

@Injectable()
export class ItemVariationService {
  constructor(private prismaService: PrismaService) {}

  async create(createItemVariationDto: CreateItemVariationDto) {
    try {
      const { menuItemId, ...rest } = createItemVariationDto;

      // Create the data object
      const data: any = { ...rest };

      // Conditionally add relationships if IDs are provided
      if (menuItemId) {
        data.menuItem = { connect: { id: menuItemId } };
      }

      // Create the ItemVariation
      const ItemVariation = await this.prismaService.itemVariation.create({
        data: data,
      });

      if (!ItemVariation) {
        throw new BadRequestException('ItemVariation not created');
      }

      return {
        message: 'ItemVariation created',
        data: ItemVariation,
      };
    } catch (error) {
      if (error.code === 'P2002') {
        throw new BadRequestException(
          'Invalid menuItemId or cartItemId or orderItemId provided',
        );
      }
      throw new InternalServerErrorException('Failed to create ItemVariation');
    }
  }

  async getAllItemVariations() {
    try {
      return this.prismaService.itemVariation.findMany({
        include: {
          menuItem: true, // Include the menuItem data
        },
      });
    } catch (error) {
      throw error;
    }
  }

  async getById(id: string) {
    try {
      const itemVariationFound =
        await this.prismaService.itemVariation.findUnique({
          where: { id },
          include: {
            menuItem: true, // Include the menuItem data
          },
        });
      if (!itemVariationFound) {
        throw new BadRequestException('ItemVariation not found');
      }
      return itemVariationFound;
    } catch (error) {
      throw error;
    }
  }

  async update(id: string, updateItemVariationDto: UpdateItemVariationDto) {
    try {
      const itemVariationToUpdate =
        await this.prismaService.itemVariation.findUnique({
          where: { id: id },
        });

      if (!itemVariationToUpdate) {
        throw new BadRequestException('ItemVariation not found');
      }

      // Extract the optional IDs and rest of the data
      const { menuItemId, ...rest } = updateItemVariationDto;

      // Create the update data object
      const data: any = { ...rest };

      // Conditionally add relationships if IDs are provided
      if (menuItemId) {
        data.cartItem = { connect: { id: menuItemId } };
      } else {
        data.cartItem = { disconnect: true };
      }

      // Update the ItemVariation
      const updateItemVariation = await this.prismaService.itemVariation.update(
        {
          where: { id },
          data: data,
        },
      );

      if (!updateItemVariation) {
        throw new InternalServerErrorException('ItemVariation update failed');
      }

      return {
        message: 'ItemVariation updated successfully',
        data: updateItemVariation,
      };
    } catch (error) {
      throw error;
    }
  }

  async delete(id: string) {
    try {
      const deletedItemVariation =
        await this.prismaService.itemVariation.delete({
          where: { id },
        });

      return {
        message: `ItemVariation is deleted`,
        data: deletedItemVariation,
      };
    } catch (error) {
      throw new BadRequestException('ItemVariation delete failed');
    }
  }
}
