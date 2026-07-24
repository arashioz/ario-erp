import { AppSettingsService } from './app-settings.service';
import { UpdateAppSettingsDto } from './dto/update-app-settings.dto';
export declare class AppSettingsController {
    private readonly appSettingsService;
    constructor(appSettingsService: AppSettingsService);
    getSettings(): Promise<any>;
    updateSettings(dto: UpdateAppSettingsDto): Promise<any>;
}
