import { BadRequestException, Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { MoodianService } from './moodian.service';
import { EnqueueMoodianDto, MoodianWebhookDto, UpdateMoodianCredentialsDto } from './dto/moodian.dto';

@ApiTags('Moodian (سامانه مودیان)')
@Controller('moodian')
export class MoodianController {
  constructor(private readonly moodianService: MoodianService) {}

  @Get('credentials')
  @ApiOperation({ summary: 'Get credentials metadata (no secrets)' })
  getCredentials() {
    return this.moodianService.getCredentialsPublic();
  }

  @Put('credentials')
  @ApiOperation({ summary: 'Update encrypted credentials & API endpoints' })
  updateCredentials(@Body() dto: UpdateMoodianCredentialsDto) {
    return this.moodianService.updateCredentials(dto);
  }

  @Post('enqueue/:officialInvoiceId')
  @ApiOperation({ summary: 'Queue official invoice for Moodian submission' })
  enqueue(@Param('officialInvoiceId') officialInvoiceId: string) {
    return this.moodianService.enqueue(officialInvoiceId);
  }

  @Post('enqueue')
  @ApiOperation({ summary: 'Queue by body' })
  enqueueBody(@Body() dto: EnqueueMoodianDto) {
    if (!dto.officialInvoiceId) throw new BadRequestException('officialInvoiceId required');
    return this.moodianService.enqueue(dto.officialInvoiceId);
  }

  @Post('process-queue')
  @ApiOperation({ summary: 'Process pending/failed queue (retry mechanism)' })
  processQueue(@Query('limit') limit?: string) {
    return this.moodianService.processQueue(limit ? Number(limit) : 10);
  }

  @Post('submissions/:id/retry')
  @ApiOperation({ summary: 'Retry a failed submission' })
  retry(@Param('id') id: string) {
    return this.moodianService.retry(id);
  }

  @Get('submissions')
  @ApiOperation({ summary: 'List submissions / transmission history' })
  list(@Query('status') status?: string) {
    return this.moodianService.listSubmissions(status);
  }

  @Get('logs')
  @ApiOperation({ summary: 'Submission & error logs' })
  logs(@Query('limit') limit?: string) {
    return this.moodianService.listLogs(limit ? Number(limit) : 100);
  }

  @Post('webhook')
  @ApiOperation({ summary: 'Webhook receiver for Moodian callbacks' })
  webhook(@Body() dto: MoodianWebhookDto) {
    return this.moodianService.handleWebhook(dto);
  }
}
