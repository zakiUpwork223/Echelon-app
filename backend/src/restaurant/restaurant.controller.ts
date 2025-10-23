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
import { RestaurantService } from './restaurant.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from '@prisma/client';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';
import { RolesGuard } from 'src/roleGuard/role.guard';
import { Roles } from 'src/roleGuard/role.decorator';
import { Role } from 'src/roleGuard/role.enum';

@UseGuards(JwtGuard, RolesGuard)
@Controller('restaurant')
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Roles(Role.ADMIN, Role.RESTAURANT)
  @Post('createNewRestaurant')
  async create(
    @Body() createRestaurantDto: CreateRestaurantDto,
    @GetUser() user: User,
  ) {
    return this.restaurantService.create(createRestaurantDto, user);
  }

  @Get('getAllRestaurants')
  async findAll() {
    return this.restaurantService.getAllRestaurants();
  }

  @Get('getRestaurantById/:id')
  async findOne(@Param('id') id: string) {
    return this.restaurantService.getById(id);
  }

  // here Owner is a login user
  @Roles(Role.ADMIN, Role.RESTAURANT)
  @Get('getOwnerRestaurants')
  async findOwnerRestaurants(@GetUser() user: User) {
    return this.restaurantService.getOwnerRestaurants(user);
  }

  @Roles(Role.ADMIN, Role.RESTAURANT)
  @Put('updateRestaurantById/:id')
  async update(
    @Param('id') id: string,
    @Body() updateRestaurantDto: UpdateRestaurantDto,
  ) {
    return this.restaurantService.update(id, updateRestaurantDto);
  }

  @Roles(Role.ADMIN, Role.RESTAURANT)
  @Delete('deleteRestaurantById/:id')
  async remove(@Param('id') id: string) {
    return this.restaurantService.delete(id);
  }
}
