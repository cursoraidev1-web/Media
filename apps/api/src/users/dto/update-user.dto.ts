import { IsEmail, IsString, MinLength, IsEnum, IsOptional, IsUrl } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MinLength(6)
  password?: string;

  @ApiProperty({ enum: ['ADMIN', 'EDITOR', 'AUTHOR', 'MODERATOR'], required: false })
  @IsOptional()
  @IsEnum(['ADMIN', 'EDITOR', 'AUTHOR', 'MODERATOR'])
  role?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsUrl()
  avatarUrl?: string;

  @ApiProperty({ enum: ['ACTIVE', 'DISABLED'], required: false })
  @IsOptional()
  @IsEnum(['ACTIVE', 'DISABLED'])
  status?: string;
}
