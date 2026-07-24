import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MarketersService } from './marketers.service';
import { MarketersController } from './marketers.controller';
import { Marketer, MarketerSchema } from './marketer.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Marketer.name, schema: MarketerSchema }])],
  controllers: [MarketersController],
  providers: [MarketersService],
  exports: [MarketersService],
})
export class MarketersModule {}
