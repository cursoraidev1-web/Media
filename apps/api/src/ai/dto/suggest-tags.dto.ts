import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SuggestTagsDto {
  @ApiProperty()
  @IsString()
  body: string;
}
