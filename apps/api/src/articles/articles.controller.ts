import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
  DefaultValuePipe,
  ParseBoolPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { PublishArticleDto } from './dto/publish-article.dto';
import { ScheduleArticleDto } from './dto/schedule-article.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('articles')
@Controller()
export class ArticlesController {
  constructor(private articlesService: ArticlesService) {}

  // Public endpoints
  @Get('articles')
  @ApiOperation({ summary: 'Get all published articles' })
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
    @Query('categoryId') categoryId?: string,
    @Query('search') search?: string,
    @Query('tag') tag?: string,
  ) {
    return this.articlesService.findAll({
      page,
      limit,
      status: 'PUBLISHED',
      categoryId,
      search,
      tag,
    });
  }

  @Get('articles/investigations')
  @ApiOperation({ summary: 'Get investigation articles' })
  findInvestigations(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
  ) {
    return this.articlesService.findAll({
      page,
      limit,
      status: 'PUBLISHED',
      isInvestigation: true,
    });
  }

  @Get('articles/:slug')
  @ApiOperation({ summary: 'Get article by slug' })
  findBySlug(@Param('slug') slug: string) {
    return this.articlesService.findBySlug(slug);
  }

  @Get('categories/:slug/articles')
  @ApiOperation({ summary: 'Get articles by category' })
  findByCategorySlug(
    @Param('slug') slug: string,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
  ) {
    return this.articlesService.findByCategorySlug(slug, page, limit);
  }

  // Admin endpoints
  @Get('admin/articles')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR', 'AUTHOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all articles (admin)' })
  findAllAdmin(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
    @Query('status') status?: string,
    @Query('categoryId') categoryId?: string,
    @Query('search') search?: string,
  ) {
    return this.articlesService.findAll({
      page,
      limit,
      status,
      categoryId,
      search,
    });
  }

  @Get('admin/articles/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR', 'AUTHOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get article by ID (admin)' })
  findOne(@Param('id') id: string) {
    return this.articlesService.findOne(id);
  }

  @Post('admin/articles')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR', 'AUTHOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create article' })
  create(@Body() createArticleDto: CreateArticleDto, @CurrentUser() user: any) {
    return this.articlesService.create(createArticleDto, user.id);
  }

  @Put('admin/articles/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR', 'AUTHOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update article' })
  update(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto) {
    return this.articlesService.update(id, updateArticleDto);
  }

  @Post('admin/articles/:id/publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Publish article' })
  publish(
    @Param('id') id: string,
    @Body() publishDto: PublishArticleDto,
    @CurrentUser() user: any,
  ) {
    return this.articlesService.publish(id, publishDto, user.id);
  }

  @Post('admin/articles/:id/schedule')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Schedule article' })
  schedule(@Param('id') id: string, @Body() scheduleDto: ScheduleArticleDto) {
    return this.articlesService.schedule(id, scheduleDto);
  }

  @Delete('admin/articles/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete article' })
  remove(@Param('id') id: string) {
    return this.articlesService.remove(id);
  }
}
