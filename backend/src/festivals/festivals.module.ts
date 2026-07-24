import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FestivalsService } from './festivals.service';
import { FestivalsController } from './festivals.controller';
import { Festival, FestivalSchema } from './festival.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Festival.name, schema: FestivalSchema }])],
  controllers: [FestivalsController],
  providers: [FestivalsService],
  exports: [FestivalsService],
})
export class FestivalsModule {}
