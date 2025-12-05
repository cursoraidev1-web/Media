import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import slugify from 'slugify';
import { PrismaService } from '../database/prisma.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';

@Injectable()
export class TagsService {
  constructor(private prisma: PrismaService) {}

  private generateSlug(name: string): string {
    return slugify(name, { lower: true, strict: true });
  }

  async findAll() {
    return this.prisma.tag.findMany({
      include: {
        _count: { select: { articles: true } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const tag = await this.prisma.tag.findUnique({
      where: { id },
      include: {
        _count: { select: { articles: true } },
      },
    });

    if (!tag) {
      throw new NotFoundException(`Tag with ID ${id} not found`);
    }

    return tag;
  }

  async create(createTagDto: CreateTagDto) {
    const slug = createTagDto.slug || this.generateSlug(createTagDto.name);

    const existing = await this.prisma.tag.findUnique({ where: { slug } });
    if (existing) {
      throw new ConflictException(`Tag with slug ${slug} already exists`);
    }

    return this.prisma.tag.create({
      data: {
        name: createTagDto.name,
        slug,
      },
    });
  }

  async update(id: string, updateTagDto: UpdateTagDto) {
    await this.findOne(id);

    if (updateTagDto.name && !updateTagDto.slug) {
      updateTagDto.slug = this.generateSlug(updateTagDto.name);
    }

    if (updateTagDto.slug) {
      const existing = await this.prisma.tag.findUnique({
        where: { slug: updateTagDto.slug },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException(`Tag with slug ${updateTagDto.slug} already exists`);
      }
    }

    return this.prisma.tag.update({
      where: { id },
      data: updateTagDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.tag.delete({ where: { id } });
    return { message: 'Tag deleted successfully' };
  }
}
