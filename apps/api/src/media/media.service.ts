import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class MediaService {
  constructor(private prisma: PrismaService) {}

  private readonly ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  private readonly MAX_SIZE = 5 * 1024 * 1024; // 5MB

  async upload(file: Express.Multer.File, userId?: string) {
    if (!this.ALLOWED_TYPES.includes(file.mimetype)) {
      throw new BadRequestException('Invalid file type');
    }

    if (file.size > this.MAX_SIZE) {
      throw new BadRequestException('File too large');
    }

    const url = `/uploads/${file.filename}`;

    return this.prisma.media.create({
      data: {
        fileName: file.originalname,
        url,
        type: file.mimetype,
        size: file.size,
        uploadedById: userId,
      },
    });
  }

  async findAll(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const [media, total] = await Promise.all([
      this.prisma.media.findMany({
        skip,
        take: limit,
        include: {
          uploadedBy: { select: { id: true, name: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.media.count(),
    ]);

    return {
      data: media,
      total,
      page,
      pageSize: limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async remove(id: string) {
    await this.prisma.media.delete({ where: { id } });
    return { message: 'Media deleted successfully' };
  }
}
