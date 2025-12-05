import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import slugify from 'slugify';
import { PrismaService } from '../database/prisma.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { PublishArticleDto } from './dto/publish-article.dto';
import { ScheduleArticleDto } from './dto/schedule-article.dto';

@Injectable()
export class ArticlesService {
  constructor(private prisma: PrismaService) {}

  private calculateReadingTime(body: string): number {
    const wordsPerMinute = 200;
    const wordCount = body.split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
  }

  private generateSlug(title: string): string {
    return slugify(title, { lower: true, strict: true });
  }

  async findAll(filters: {
    page?: number;
    limit?: number;
    status?: string;
    categoryId?: string;
    search?: string;
    tag?: string;
    isInvestigation?: boolean;
  }) {
    const page = filters.page || 1;
    const limit = Math.min(filters.limit || 20, 100);
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filters.status) {
      where.status = filters.status;
    } else {
      where.status = 'PUBLISHED';
    }

    if (filters.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { body: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    if (filters.tag) {
      where.tags = {
        some: {
          tag: {
            slug: filters.tag,
          },
        },
      };
    }

    if (filters.isInvestigation !== undefined) {
      where.isInvestigation = filters.isInvestigation;
    }

    const [articles, total] = await Promise.all([
      this.prisma.article.findMany({
        where,
        skip,
        take: limit,
        include: {
          category: { select: { id: true, name: true, slug: true } },
          author: { select: { id: true, name: true, avatarUrl: true } },
          editor: { select: { id: true, name: true } },
          tags: { include: { tag: true } },
        },
        orderBy: { publishedAt: 'desc' },
      }),
      this.prisma.article.count({ where }),
    ]);

    return {
      data: articles,
      total,
      page,
      pageSize: limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findBySlug(slug: string) {
    const article = await this.prisma.article.findUnique({
      where: { slug },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        author: { select: { id: true, name: true, avatarUrl: true } },
        editor: { select: { id: true, name: true } },
        tags: { include: { tag: true } },
      },
    });

    if (!article) {
      throw new NotFoundException(`Article with slug ${slug} not found`);
    }

    return article;
  }

  async findOne(id: string) {
    const article = await this.prisma.article.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        author: { select: { id: true, name: true, avatarUrl: true } },
        editor: { select: { id: true, name: true } },
        tags: { include: { tag: true } },
      },
    });

    if (!article) {
      throw new NotFoundException(`Article with ID ${id} not found`);
    }

    return article;
  }

  async findByCategorySlug(categorySlug: string, page: number = 1, limit: number = 20) {
    const category = await this.prisma.category.findUnique({
      where: { slug: categorySlug },
    });

    if (!category) {
      throw new NotFoundException(`Category with slug ${categorySlug} not found`);
    }

    return this.findAll({ page, limit, categoryId: category.id, status: 'PUBLISHED' });
  }

  async create(createArticleDto: CreateArticleDto, authorId: string) {
    const slug = createArticleDto.slug || this.generateSlug(createArticleDto.title);

    const existingArticle = await this.prisma.article.findUnique({
      where: { slug },
    });

    if (existingArticle) {
      throw new ConflictException(`Article with slug ${slug} already exists`);
    }

    const readingTimeMinutes = this.calculateReadingTime(createArticleDto.body);

    const article = await this.prisma.article.create({
      data: {
        title: createArticleDto.title,
        slug,
        excerpt: createArticleDto.excerpt,
        body: createArticleDto.body,
        categoryId: createArticleDto.categoryId,
        featuredImageUrl: createArticleDto.featuredImageUrl,
        seoTitle: createArticleDto.seoTitle,
        seoDescription: createArticleDto.seoDescription,
        authorId,
        readingTimeMinutes,
        isInvestigation: createArticleDto.isInvestigation || false,
        status: createArticleDto.status || 'DRAFT',
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        author: { select: { id: true, name: true, avatarUrl: true } },
        tags: { include: { tag: true } },
      },
    });

    if (createArticleDto.tags && createArticleDto.tags.length > 0) {
      await this.addTags(article.id, createArticleDto.tags);
    }

    return article;
  }

  async update(id: string, updateArticleDto: UpdateArticleDto) {
    await this.findOne(id);

    if (updateArticleDto.title && !updateArticleDto.slug) {
      updateArticleDto.slug = this.generateSlug(updateArticleDto.title);
    }

    if (updateArticleDto.slug) {
      const existingArticle = await this.prisma.article.findUnique({
        where: { slug: updateArticleDto.slug },
      });

      if (existingArticle && existingArticle.id !== id) {
        throw new ConflictException(`Article with slug ${updateArticleDto.slug} already exists`);
      }
    }

    const data: any = { ...updateArticleDto };

    if (updateArticleDto.body) {
      data.readingTimeMinutes = this.calculateReadingTime(updateArticleDto.body);
    }

    // Remove tags from update data
    const tags = data.tags;
    delete data.tags;

    const article = await this.prisma.article.update({
      where: { id },
      data,
      include: {
        category: { select: { id: true, name: true, slug: true } },
        author: { select: { id: true, name: true, avatarUrl: true } },
        editor: { select: { id: true, name: true } },
        tags: { include: { tag: true } },
      },
    });

    if (tags) {
      await this.prisma.articleTag.deleteMany({ where: { articleId: id } });
      await this.addTags(id, tags);
    }

    return article;
  }

  async publish(id: string, publishDto: PublishArticleDto, editorId: string) {
    await this.findOne(id);

    const article = await this.prisma.article.update({
      where: { id },
      data: {
        status: 'PUBLISHED',
        publishedAt: publishDto.publishedAt || new Date(),
        editorId,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        author: { select: { id: true, name: true, avatarUrl: true } },
        editor: { select: { id: true, name: true } },
        tags: { include: { tag: true } },
      },
    });

    return article;
  }

  async schedule(id: string, scheduleDto: ScheduleArticleDto) {
    await this.findOne(id);

    const article = await this.prisma.article.update({
      where: { id },
      data: {
        status: 'SCHEDULED',
        scheduledFor: scheduleDto.scheduledFor,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        author: { select: { id: true, name: true, avatarUrl: true } },
        editor: { select: { id: true, name: true } },
        tags: { include: { tag: true } },
      },
    });

    return article;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.article.delete({ where: { id } });
    return { message: 'Article deleted successfully' };
  }

  private async addTags(articleId: string, tagIds: string[]) {
    const data = tagIds.map((tagId) => ({
      articleId,
      tagId,
    }));

    await this.prisma.articleTag.createMany({
      data,
      skipDuplicates: true,
    });
  }

  async incrementViewCount(id: string) {
    await this.prisma.article.update({
      where: { id },
      data: {
        viewCount: { increment: 1 },
      },
    });
  }
}
