import { Body, Controller, Get, Put } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CompanyService } from './company.service';
import { UpdateCompanyDto } from './dto/update-company.dto';

@ApiTags('Company')
@Controller('company')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Get()
  @ApiOperation({ summary: 'Get company profile' })
  get() {
    return this.companyService.get();
  }

  @Put()
  @ApiOperation({ summary: 'Update company profile' })
  update(@Body() dto: UpdateCompanyDto) {
    return this.companyService.update(dto);
  }
}
