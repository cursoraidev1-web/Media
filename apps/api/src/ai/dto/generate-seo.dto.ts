import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GenerateSeoDto {
  @ApiProperty()
  @IsString()
  body: string;
}
