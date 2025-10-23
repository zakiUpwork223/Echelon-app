import {
  Controller,
  Post,
  Body,
  Param,
  Get,
  Put,
  Delete,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { User } from '.prisma/client'; // Assuming Prisma User model is available
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';

@UseGuards(JwtGuard)
@Controller('address')
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @Post('createNewAddress')
  async create(
    @Body() createAddressDto: CreateAddressDto,
    @GetUser() user: User,
  ) {
    return this.addressService.create(createAddressDto, user);
  }

  @Get('getAllAddresses')
  async getAllAddresses() {
    return this.addressService.getAllAddresses();
  }

  @Get('getAddressById/:id')
  async getById(@Param('id') id: string) {
    return this.addressService.getById(id);
  }

  @Get('getUserAddresses')
  async getUserAddresses(@GetUser() user: User) {
    return this.addressService.getUserAddresses(user);
  }

  @Put('updateAddressById/:id')
  async update(
    @Param('id') id: string,
    @Body() updateAddressDto: UpdateAddressDto,
  ) {
    return this.addressService.update(id, updateAddressDto);
  }

  @Delete('deleteAddressById/:id')
  async delete(@Param('id') id: string) {
    return this.addressService.delete(id);
  }
}
