import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { User } from '@prisma/client';

@Injectable()
export class CartService {
  constructor(private prismaService: PrismaService) {}

  async create(user: User) {
    try {
      const cartCreated = await this.prismaService.cart.create({
        data: {
          customer: { connect: { id: user.id } },
          // Connect the cart to the customer
        },
      });
      if (!cartCreated) {
        throw new BadRequestException('Cart not created');
      }
      return {
        message: 'Cart created',
        data: cartCreated,
      };
    } catch (error) {
      if (error.code === 'P2002') {
        throw new BadRequestException('Invalid customerId provided');
      }
      throw new InternalServerErrorException('Failed to create Cart');
    }
  }

  async getById(id: string) {
    try {
      const cartFound = await this.prismaService.cart.findUnique({
        where: { id },
        include: {
          customer: true, // Include the customer data
          items: true, // Include the items data
        },
      });
      if (!cartFound) {
        throw new BadRequestException('Cart not found');
      }
      return cartFound;
    } catch (error) {
      throw error;
    }
  }

  async getCustomerCart(user: User) {
    try {
      const customerCart = await this.prismaService.cart.findMany({
        where: { customerId: user.id },
        include: {
          customer: true, // Include the customer data
          items: true, // Include the items data
        },
      });

      if (!customerCart) {
        throw new BadRequestException(
          'The Cart have not been created yet for that desired customer',
        );
      }

      return {
        message: 'Cart of desired customer',
        data: customerCart,
      };
    } catch (error) {
      throw error;
    }
  }

  async delete(id: string) {
    try {
      const deletedCart = await this.prismaService.cart.delete({
        where: { id },
      });

      return { message: `Cart is deleted`, data: deletedCart };
    } catch (error) {
      throw new BadRequestException('Cart delete failed');
    }
  }
}
