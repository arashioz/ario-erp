import { Body, Controller, Get, Post } from '@nestjs/common';
import { BackupService } from './backup.service';

@Controller('backup')
export class BackupController {
  constructor(private readonly backupService: BackupService) {}

  @Get('export')
  exportAll() {
    return this.backupService.exportAll();
  }

  @Post('import')
  importAll(
    @Body()
    body: {
      password?: string;
      mode?: 'replace' | 'merge';
      version?: number;
      collections?: Record<string, unknown[]>;
      exportedAt?: string;
      app?: string;
    },
  ) {
    return this.backupService.importAll(body);
  }
}
