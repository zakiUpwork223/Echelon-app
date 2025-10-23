import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SwaggerModule } from '@nestjs/swagger';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { MailerModule } from './mailer/mailer.module';
import { ImageModule } from './image/image.module';
import { AddressModule } from './address/address.module';
import { RestaurantModule } from './restaurant/restaurant.module';
import { LocationModule } from './location/location.module';
import { MenuItemModule } from './menu-item/menu-item.module';
import { VehicleModule } from './vehicle/vehicle.module';
import { ItemVariationModule } from './item-variation/item-variation.module';
import { CartModule } from './cart/cart.module';
import { CartItemModule } from './cart-item/cart-item.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    UsersModule,
    AuthModule,
    MailerModule,
    ImageModule,
    AddressModule,
    RestaurantModule,
    LocationModule,
    MenuItemModule,
    VehicleModule,
    ItemVariationModule,
    CartModule,
    CartItemModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
