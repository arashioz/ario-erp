import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { FollowUpsService } from './follow-ups.service';

@Controller('follow-ups')
export class FollowUpsController {
  constructor(private readonly followUpsService: FollowUpsService) {}

  @Get()
  list(@Query('days') days?: string) {
    return this.followUpsService.listDue(days ? Number(days) : 30);
  }

  @Patch(':customerId')
  upsert(
    @Param('customerId') customerId: string,
    @Body() body: { done?: boolean; notes?: string; marketer?: string; remindAt?: string | null },
  ) {
    return this.followUpsService.upsert(customerId, body);
  }
}
