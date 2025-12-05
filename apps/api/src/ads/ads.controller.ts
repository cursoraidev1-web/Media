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
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AdsService } from './ads.service';
import { CreateAdSlotDto } from './dto/create-ad-slot.dto';
import { CreateAdCampaignDto } from './dto/create-ad-campaign.dto';
import { UpdateAdCampaignDto } from './dto/update-ad-campaign.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('ads')
@Controller()
export class AdsController {
  constructor(private adsService: AdsService) {}

  // Public endpoint
  @Get('ads/slots/:location')
  @ApiOperation({ summary: 'Get active ad for a location' })
  getActiveAdByLocation(@Param('location') location: string) {
    return this.adsService.getActiveAdByLocation(location);
  }

  // Admin endpoints - Slots
  @Get('admin/ad-slots')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all ad slots' })
  findAllSlots() {
    return this.adsService.findAllSlots();
  }

  @Post('admin/ad-slots')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create ad slot' })
  createSlot(@Body() createAdSlotDto: CreateAdSlotDto) {
    return this.adsService.createSlot(createAdSlotDto);
  }

  @Delete('admin/ad-slots/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete ad slot' })
  removeSlot(@Param('id') id: string) {
    return this.adsService.removeSlot(id);
  }

  // Admin endpoints - Campaigns
  @Get('admin/ad-campaigns')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'EDITOR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all ad campaigns' })
  findAllCampaigns(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
  ) {
    return this.adsService.findAllCampaigns(page, limit);
  }

  @Post('admin/ad-campaigns')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create ad campaign' })
  createCampaign(@Body() createAdCampaignDto: CreateAdCampaignDto) {
    return this.adsService.createCampaign(createAdCampaignDto);
  }

  @Put('admin/ad-campaigns/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update ad campaign' })
  updateCampaign(@Param('id') id: string, @Body() updateAdCampaignDto: UpdateAdCampaignDto) {
    return this.adsService.updateCampaign(id, updateAdCampaignDto);
  }

  @Delete('admin/ad-campaigns/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete ad campaign' })
  removeCampaign(@Param('id') id: string) {
    return this.adsService.removeCampaign(id);
  }
}
