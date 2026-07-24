import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MarketerCart, MarketerCartSchema } from './marketer-cart.schema';
import { MarketerCartsService } from './marketer-carts.service';
import { MarketerCartsController } from './marketer-carts.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: MarketerCart.name, schema: MarketerCartSchema }]),
  ],
  controllers: [MarketerCartsController],
  providers: [MarketerCartsService],
  exports: [MarketerCartsService],
})
export class MarketerCartsModule {}
