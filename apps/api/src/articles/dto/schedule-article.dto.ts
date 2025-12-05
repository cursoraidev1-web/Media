import { IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ScheduleArticleDto {
  @ApiProperty()
  @IsDateString()
  scheduledFor: Date;
}
