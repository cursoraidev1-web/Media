import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RecordPageViewDto {
  @ApiProperty()
  @IsString()
  path: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  articleId?: string;

  @ApiProperty({ default: false })
  @IsOptional()
  @IsBoolean()
  isUnique?: boolean;
}
