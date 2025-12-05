import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { RecordPageViewDto } from './dto/record-page-view.dto';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async recordPageView(recordPageViewDto: RecordPageViewDto) {
    const date = new Date();
    date.setHours(0, 0, 0, 0);

    const existing = await this.prisma.analyticsPageView.findFirst({
      where: {
        path: recordPageViewDto.path,
        articleId: recordPageViewDto.articleId,
        date,
      },
    });

    if (existing) {
      await this.prisma.analyticsPageView.update({
        where: { id: existing.id },
        data: {
          views: { increment: 1 },
          uniqueViews: { increment: recordPageViewDto.isUnique ? 1 : 0 },
        },
      });
    } else {
      await this.prisma.analyticsPageView.create({
        data: {
          path: recordPageViewDto.path,
          articleId: recordPageViewDto.articleId,
          date,
          views: 1,
          uniqueViews: recordPageViewDto.isUnique ? 1 : 0,
        },
      });
    }

    // Increment article view count if articleId provided
    if (recordPageViewDto.articleId) {
      await this.prisma.article.update({
        where: { id: recordPageViewDto.articleId },
        data: { viewCount: { increment: 1 } },
      });
    }

    return { success: true };
  }

  async getSummary(days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Top articles by views
    const topArticles = await this.prisma.article.findMany({
      where: {
        status: 'PUBLISHED',
        publishedAt: { gte: startDate },
      },
      select: {
        id: true,
        title: true,
        slug: true,
        viewCount: true,
        category: { select: { name: true } },
      },
      orderBy: { viewCount: 'desc' },
      take: 10,
    });

    // Views by category
    const viewsByCategory = await this.prisma.article.groupBy({
      by: ['categoryId'],
      where: {
        status: 'PUBLISHED',
        publishedAt: { gte: startDate },
      },
      _sum: { viewCount: true },
      orderBy: { _sum: { viewCount: 'desc' } },
    });

    const categoryData = await Promise.all(
      viewsByCategory.map(async (item) => {
        const category = await this.prisma.category.findUnique({
          where: { id: item.categoryId },
          select: { name: true, slug: true },
        });
        return {
          category: category?.name,
          slug: category?.slug,
          views: item._sum.viewCount || 0,
        };
      })
    );

    // Total stats
    const totalArticles = await this.prisma.article.count({
      where: { status: 'PUBLISHED' },
    });

    const totalViews = await this.prisma.article.aggregate({
      _sum: { viewCount: true },
    });

    return {
      totalArticles,
      totalViews: totalViews._sum.viewCount || 0,
      topArticles,
      viewsByCategory: categoryData,
    };
  }
}
