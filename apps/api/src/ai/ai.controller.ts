import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AiService } from './ai.service';
import { SuggestTitleDto } from './dto/suggest-title.dto';
import { SummarizeDto } from './dto/summarize.dto';
import { GenerateSeoDto } from './dto/generate-seo.dto';
import { SuggestTagsDto } from './dto/suggest-tags.dto';
import { RewriteDto } from './dto/rewrite.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('ai')
@Controller('admin/ai')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'EDITOR', 'AUTHOR')
@ApiBearerAuth()
export class AiController {
  constructor(private aiService: AiService) {}

  @Post('suggest-title')
  @ApiOperation({ summary: 'Suggest article titles using AI' })
  suggestTitles(@Body() dto: SuggestTitleDto, @CurrentUser() user: any) {
    return this.aiService.suggestTitles(dto.body, user?.id);
  }

  @Post('summarize')
  @ApiOperation({ summary: 'Summarize article using AI' })
  summarize(@Body() dto: SummarizeDto, @CurrentUser() user: any) {
    return this.aiService.summarize(dto.body, dto.maxWords, user?.id);
  }

  @Post('generate-seo')
  @ApiOperation({ summary: 'Generate SEO metadata using AI' })
  generateSeo(@Body() dto: GenerateSeoDto, @CurrentUser() user: any) {
    return this.aiService.generateSeo(dto.body, user?.id);
  }

  @Post('suggest-tags')
  @ApiOperation({ summary: 'Suggest tags using AI' })
  suggestTags(@Body() dto: SuggestTagsDto, @CurrentUser() user: any) {
    return this.aiService.suggestTags(dto.body, user?.id);
  }

  @Post('rewrite')
  @ApiOperation({ summary: 'Rewrite article using AI' })
  rewrite(@Body() dto: RewriteDto, @CurrentUser() user: any) {
    return this.aiService.rewrite(dto.body, dto.tone, user?.id);
  }
}
