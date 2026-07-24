import { Body, Controller, Get, Put } from '@nestjs/common';
import { AppSettingsService } from './app-settings.service';
import { UpdateAppSettingsDto } from './dto/update-app-settings.dto';

@Controller('app-settings')
export class AppSettingsController {
  constructor(private readonly appSettingsService: AppSettingsService) {}

  @Get()
  getSettings() {
    return this.appSettingsService.getSettings();
  }

  @Put()
  updateSettings(@Body() dto: UpdateAppSettingsDto) {
    return this.appSettingsService.updateSettings(dto);
  }
}
