import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { User } from '@prisma/client';

@Injectable()
export class CartItemService {
  constructor(private prismaService: PrismaService) {}

  async create(createCartItemDto: CreateCartItemDto) {
    try {
      const { itemId, cartId, ...rest } = createCartItemDto;

      // Create the data object
      const data: any = { ...rest };

      // Conditionally add relationships if IDs are provided
      if (itemId) {
        data.item = { connect: { id: itemId } };
      }

      if (cartId) {
        data.cart = { connect: { id: cartId } };
      }

      // Create the cartItem
      const cartItemCreated = await this.prismaService.cartItem.create({
        data: data,
      });

      if (!cartItemCreated) {
        throw new BadRequestException('CartItem not created');
      }
      return {
        message: 'CartItem created',
        data: cartItemCreated,
      };
    } catch (error) {
      if (error.code === 'P2002') {
        throw new BadRequestException('Invalid itemId or cartId provided');
      }
      throw new InternalServerErrorException('Failed to create CartItem');
    }
  }

  async getAllCartItems() {
    try {
      return this.prismaService.cartItem.findMany({
        include: {
          item: true, // Include the item data
          cart: true, // Include the cart data
        },
      });
    } catch (error) {
      throw error;
    }
  }

  async getById(id: string) {
    try {
      const cartItemFound = await this.prismaService.cartItem.findUnique({
        where: { id },
        include: {
          item: true, // Include the item data
          cart: true, // Include the cart data
        },
      });
      if (!cartItemFound) {
        throw new BadRequestException('CartItem not found');
      }
      return cartItemFound;
    } catch (error) {
      throw error;
    }
  }

  async getCartCartItems(cartId: string) {
    try {
      const cartCartItems = await this.prismaService.cartItem.findMany({
        where: { cartId: cartId },
        include: {
          item: true, // Include the item data
          cart: true, // Include the cart data
        },
      });

      if (!cartCartItems) {
        throw new BadRequestException(
          'The cartItem have not been created yet for that desired cart',
        );
      }

      return {
        message: 'CartItem of desired cart',
        data: cartCartItems,
      };
    } catch (error) {
      throw error;
    }
  }

  async update(id: string, updateCartItemDto: UpdateCartItemDto) {
    try {
      const cartItemToUpdate = await this.prismaService.cartItem.findUnique({
        where: { id: id },
      });

      if (!cartItemToUpdate) {
        throw new BadRequestException('CartItem not found');
      }

      // Extract the optional IDs and rest of the data
      const { itemId, cartId, ...rest } = updateCartItemDto;

      // Create the update data object
      const data: any = { ...rest };

      // Conditionally add relationships if IDs are provided
      if (itemId) {
        data.item = { connect: { id: itemId } };
      } else {
        data.item = { disconnect: true };
      }

      if (cartId) {
        data.cart = { connect: { id: cartId } };
      } else {
        data.cart = { disconnect: true };
      }

      // Update the CartItem
      const updateCartItem = await this.prismaService.cartItem.update({
        where: { id },
        data: data,
      });

      if (!updateCartItem) {
        throw new InternalServerErrorException('CartItem update failed');
      }

      return {
        message: 'CartItem updated successfully',
        data: updateCartItem,
      };
    } catch (error) {
      throw error;
    }
  }

  async delete(id: string) {
    try {
      const deletedCartItem = await this.prismaService.cartItem.delete({
        where: { id },
      });

      return { message: `CartItem is deleted`, data: deletedCartItem };
    } catch (error) {
      throw new BadRequestException('CartItem delete failed');
    }
  }
}
