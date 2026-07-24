import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ChecksService } from './checks.service';
import { ChecksController } from './checks.controller';
import { Check, CheckSchema } from './check.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Check.name, schema: CheckSchema }])],
  controllers: [ChecksController],
  providers: [ChecksService],
  exports: [ChecksService],
})
export class ChecksModule {}
