import { IsString, IsOptional, IsEnum, IsBoolean, IsArray, IsUrl } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateArticleDto {
  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  excerpt?: string;

  @ApiProperty()
  @IsString()
  body: string;

  @ApiProperty({ enum: ['DRAFT', 'REVIEW', 'PUBLISHED', 'SCHEDULED'], default: 'DRAFT' })
  @IsOptional()
  @IsEnum(['DRAFT', 'REVIEW', 'PUBLISHED', 'SCHEDULED'])
  status?: string;

  @ApiProperty()
  @IsString()
  categoryId: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsUrl()
  featuredImageUrl?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  seoTitle?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  seoDescription?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isInvestigation?: boolean;

  @ApiProperty({ required: false, type: [String] })
  @IsOptional()
  @IsArray()
  tags?: string[];
}
