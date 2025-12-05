import { IsString, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SummarizeDto {
  @ApiProperty()
  @IsString()
  body: string;

  @ApiProperty({ required: false, default: 50 })
  @IsOptional()
  @IsNumber()
  maxWords?: number;
}
