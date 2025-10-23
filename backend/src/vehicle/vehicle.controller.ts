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
import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from '@prisma/client';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';
import { RolesGuard } from 'src/roleGuard/role.guard';
import { Role } from 'src/roleGuard/role.enum';
import { Roles } from 'src/roleGuard/role.decorator';

@UseGuards(JwtGuard, RolesGuard)
@Controller('vehicle')
export class VehicleController {
  constructor(private readonly vehicleService: VehicleService) {}

  @Roles(Role.ADMIN, Role.RIDER)
  @Post('createNewVehicle')
  async create(
    @Body() createVehicleDto: CreateVehicleDto,
    @GetUser() user: User,
  ) {
    return this.vehicleService.create(createVehicleDto, user);
  }

  @Get('getAllVehicles')
  async findAll() {
    return this.vehicleService.getAllVehicles();
  }

  @Get('getVehicleById/:id')
  async findOne(@Param('id') id: string) {
    return this.vehicleService.getById(id);
  }

  // here Owner is a login user
  @Roles(Role.ADMIN, Role.RIDER)
  @Get('getOwnerVehicle')
  async findOwnerVehicle(@GetUser() user: User) {
    return this.vehicleService.getOwnerVehicle(user);
  }

  @Roles(Role.ADMIN, Role.RIDER)
  @Put('updateVehicleById/:id')
  async update(
    @Param('id') id: string,
    @Body() updateVehicleDto: UpdateVehicleDto,
  ) {
    return this.vehicleService.update(id, updateVehicleDto);
  }

  @Roles(Role.ADMIN, Role.RIDER)
  @Delete('deleteVehicleById/:id')
  async remove(@Param('id') id: string) {
    return this.vehicleService.delete(id);
  }
}
