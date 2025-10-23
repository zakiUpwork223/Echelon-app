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
import { CartService } from './cart.service';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from '@prisma/client';
import { RolesGuard } from 'src/roleGuard/role.guard';
import { Roles } from 'src/roleGuard/role.decorator';
import { Role } from 'src/roleGuard/role.enum';

@UseGuards(JwtGuard, RolesGuard)
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Roles(Role.ADMIN, Role.CUSTOMER)
  @Post('createNewCart')
  async create(@GetUser() user: User) {
    return this.cartService.create(user);
  }

  @Roles(Role.ADMIN, Role.CUSTOMER)
  @Get('getCartById/:id')
  async findOne(@Param('id') id: string) {
    return this.cartService.getById(id);
  }

  @Roles(Role.ADMIN, Role.CUSTOMER)
  @Get('getCustomerCart')
  async findCustomerCart(@GetUser() user: User) {
    return this.cartService.getCustomerCart(user);
  }

  @Roles(Role.ADMIN, Role.CUSTOMER)
  @Delete('deleteCartById/:id')
  async remove(@Param('id') id: string) {
    return this.cartService.delete(id);
  }
}
