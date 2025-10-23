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
import { LocationService } from './location.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from '@prisma/client';

@UseGuards(JwtGuard)
@Controller('location')
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  @Post('createNewLocation')
  async create(@Body() createLocationDto: CreateLocationDto) {
    return this.locationService.create(createLocationDto);
  }

  @Get('getAllLocations')
  async findAll() {
    return this.locationService.getAllLocations();
  }

  @Get('getLocationById/:id')
  async findOne(@Param('id') id: string) {
    return this.locationService.getById(id);
  }

  @Get('getRestaurantLocation/:restaurantId')
  async findRestaurantLocation(@Param('restaurantId') restaurantId: string) {
    return this.locationService.getRestaurantLocation(restaurantId);
  }

  @Put('updateLocationById/:id')
  async update(
    @Param('id') id: string,
    @Body() updateLocationDto: UpdateLocationDto,
  ) {
    return this.locationService.update(id, updateLocationDto);
  }

  @Delete('deleteLocationById/:id')
  async remove(@Param('id') id: string) {
    return this.locationService.delete(id);
  }
}
