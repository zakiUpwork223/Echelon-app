import { Module } from '@nestjs/common';
import { ItemVariationService } from './item-variation.service';
import { ItemVariationController } from './item-variation.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [ItemVariationController],
  providers: [ItemVariationService,PrismaService],
})
export class ItemVariationModule {}
