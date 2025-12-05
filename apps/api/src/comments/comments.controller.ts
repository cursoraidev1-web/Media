import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('comments')
@Controller()
export class CommentsController {
  constructor(private commentsService: CommentsService) {}

  @Get('articles/:id/comments')
  @ApiOperation({ summary: 'Get approved comments for an article' })
  findByArticleId(@Param('id') id: string) {
    return this.commentsService.findByArticleId(id);
  }

  @Post('articles/:id/comments')
  @ApiOperation({ summary: 'Create a comment on an article' })
  create(@Param('id') id: string, @Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(id, createCommentDto);
  }

  @Get('admin/comments')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR', 'MODERATOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all comments (admin)' })
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
    @Query('status') status?: string,
  ) {
    return this.commentsService.findAll({ page, limit, status });
  }

  @Post('admin/comments/:id/approve')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR', 'MODERATOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Approve comment' })
  approve(@Param('id') id: string) {
    return this.commentsService.approve(id);
  }

  @Post('admin/comments/:id/reject')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR', 'MODERATOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Reject comment' })
  reject(@Param('id') id: string) {
    return this.commentsService.reject(id);
  }

  @Delete('admin/comments/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'MODERATOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete comment' })
  remove(@Param('id') id: string) {
    return this.commentsService.remove(id);
  }
}
