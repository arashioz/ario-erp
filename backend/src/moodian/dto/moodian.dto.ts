import { IsBoolean, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateMoodianCredentialsDto {
  @ApiPropertyOptional({ description: 'Plain client id — stored encrypted' })
  @IsOptional()
  @IsString()
  clientId?: string;

  @ApiPropertyOptional({ description: 'Plain client secret — stored encrypted' })
  @IsOptional()
  @IsString()
  clientSecret?: string;

  @ApiPropertyOptional({ description: 'API bearer token — stored encrypted' })
  @IsOptional()
  @IsString()
  apiToken?: string;

  @ApiPropertyOptional({ description: 'Certificate PEM — stored encrypted' })
  @IsOptional()
  @IsString()
  certificatePem?: string;

  @ApiPropertyOptional({ description: 'Private key PEM — stored encrypted' })
  @IsOptional()
  @IsString()
  privateKey?: string;

  @ApiPropertyOptional({ description: 'Configurable API base URL' })
  @IsOptional()
  @IsString()
  apiBaseUrl?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  submitPath?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  inquiryPath?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  sandbox?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}

export class EnqueueMoodianDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  officialInvoiceId?: string;
}

export class MoodianWebhookDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  externalUid?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  status?: string;

  @ApiPropertyOptional()
  @IsOptional()
  payload?: Record<string, unknown>;
}
