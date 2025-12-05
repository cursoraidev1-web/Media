import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.setting.findMany({
      orderBy: { key: 'asc' },
    });
  }

  async findByKey(key: string) {
    const setting = await this.prisma.setting.findUnique({ where: { key } });
    if (!setting) {
      throw new NotFoundException(`Setting with key ${key} not found`);
    }
    return setting;
  }

  async create(createSettingDto: CreateSettingDto) {
    return this.prisma.setting.create({
      data: createSettingDto,
    });
  }

  async update(key: string, updateSettingDto: UpdateSettingDto) {
    await this.findByKey(key);
    return this.prisma.setting.update({
      where: { key },
      data: updateSettingDto,
    });
  }

  async remove(key: string) {
    await this.findByKey(key);
    await this.prisma.setting.delete({ where: { key } });
    return { message: 'Setting deleted successfully' };
  }
}
