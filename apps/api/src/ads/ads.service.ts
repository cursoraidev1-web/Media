import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateAdSlotDto } from './dto/create-ad-slot.dto';
import { CreateAdCampaignDto } from './dto/create-ad-campaign.dto';
import { UpdateAdCampaignDto } from './dto/update-ad-campaign.dto';

@Injectable()
export class AdsService {
  constructor(private prisma: PrismaService) {}

  // Ad Slots
  async findAllSlots() {
    return this.prisma.adSlot.findMany({
      include: {
        _count: { select: { campaigns: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createSlot(createAdSlotDto: CreateAdSlotDto) {
    return this.prisma.adSlot.create({
      data: createAdSlotDto,
    });
  }

  async removeSlot(id: string) {
    await this.prisma.adSlot.delete({ where: { id } });
    return { message: 'Ad slot deleted successfully' };
  }

  // Ad Campaigns
  async findAllCampaigns(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const [campaigns, total] = await Promise.all([
      this.prisma.adCampaign.findMany({
        skip,
        take: limit,
        include: {
          slot: { select: { id: true, name: true, location: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.adCampaign.count(),
    ]);

    return {
      data: campaigns,
      total,
      page,
      pageSize: limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async createCampaign(createAdCampaignDto: CreateAdCampaignDto) {
    return this.prisma.adCampaign.create({
      data: createAdCampaignDto,
      include: {
        slot: { select: { id: true, name: true, location: true } },
      },
    });
  }

  async updateCampaign(id: string, updateAdCampaignDto: UpdateAdCampaignDto) {
    return this.prisma.adCampaign.update({
      where: { id },
      data: updateAdCampaignDto,
      include: {
        slot: { select: { id: true, name: true, location: true } },
      },
    });
  }

  async removeCampaign(id: string) {
    await this.prisma.adCampaign.delete({ where: { id } });
    return { message: 'Ad campaign deleted successfully' };
  }

  // Public endpoint to get active ads for a location
  async getActiveAdByLocation(location: string) {
    const now = new Date();

    const campaigns = await this.prisma.adCampaign.findMany({
      where: {
        slot: { location: location as any },
        isActive: true,
        startDate: { lte: now },
        endDate: { gte: now },
      },
      include: {
        slot: { select: { id: true, name: true, location: true } },
      },
      take: 1,
    });

    return campaigns.length > 0 ? campaigns[0] : null;
  }
}
