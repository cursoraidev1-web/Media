import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SuggestTitleDto {
  @ApiProperty()
  @IsString()
  body: string;
}
