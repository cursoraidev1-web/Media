import { IsString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAdSlotDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty({ enum: ['HOME_TOP', 'SIDEBAR', 'INLINE_ARTICLE'] })
  @IsEnum(['HOME_TOP', 'SIDEBAR', 'INLINE_ARTICLE'])
  location: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;
}
