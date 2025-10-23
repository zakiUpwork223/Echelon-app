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
import { CartItemService } from './cart-item.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';
import { Roles } from 'src/roleGuard/role.decorator';
import { Role } from 'src/roleGuard/role.enum';
import { RolesGuard } from 'src/roleGuard/role.guard';

@UseGuards(JwtGuard, RolesGuard)
@Controller('cartItem')
export class CartItemController {
  constructor(private readonly cartItemService: CartItemService) {}

  @Roles(Role.ADMIN, Role.CUSTOMER)
  @Post('createNewCartItem')
  async create(@Body() createCartItemDto: CreateCartItemDto) {
    return this.cartItemService.create(createCartItemDto);
  }

  @Get('getAllCartItems')
  async findAll() {
    return this.cartItemService.getAllCartItems();
  }

  @Get('getCartItemById/:id')
  async findOne(@Param('id') id: string) {
    return this.cartItemService.getById(id);
  }

  @Get('getCartCartItems/:cartId')
  async findCartCartItems(@Param('cartId') cartId: string) {
    return this.cartItemService.getCartCartItems(cartId);
  }

  @Put('updateCartItemById/:id')
  async update(
    @Param('id') id: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ) {
    return this.cartItemService.update(id, updateCartItemDto);
  }

  @Delete('deleteCartItemById/:id')
  async remove(@Param('id') id: string) {
    return this.cartItemService.delete(id);
  }
}
