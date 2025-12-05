import { IsString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RewriteDto {
  @ApiProperty()
  @IsString()
  body: string;

  @ApiProperty({ enum: ['shorter', 'clearer', 'more_formal'], default: 'clearer', required: false })
  @IsOptional()
  @IsEnum(['shorter', 'clearer', 'more_formal'])
  tone?: string;
}
