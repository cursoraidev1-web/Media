import { IsOptional, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PublishArticleDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  publishedAt?: Date;
}
