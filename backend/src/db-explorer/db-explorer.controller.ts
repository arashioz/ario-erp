import { Body, Controller, Get, Post } from '@nestjs/common';
import { DbExplorerService } from './db-explorer.service';

@Controller('db-explorer')
export class DbExplorerController {
  constructor(private readonly dbExplorerService: DbExplorerService) {}

  @Get('collections')
  async listCollections() {
    return { collections: await this.dbExplorerService.listCollections() };
  }

  @Post('query')
  query(
    @Body()
    body: {
      password?: string;
      collection: string;
      filter?: Record<string, unknown>;
      projection?: Record<string, unknown>;
      sort?: Record<string, 1 | -1>;
      limit?: number;
      skip?: number;
    },
  ) {
    return this.dbExplorerService.query(body);
  }
}
