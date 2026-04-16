import { Controller, Get, Post, Body, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PromoCodesService } from './promo-codes.service';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';
import { PromoCode } from './promo-code.entity';

@ApiTags('promo-codes')
@Controller('promo-codes')
export class PromoCodesController {
  constructor(private readonly promoCodesService: PromoCodesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new promo code' })
  @ApiResponse({ status: 201, type: PromoCode })
  @ApiResponse({ status: 409, description: 'Code already exists' })
  create(@Body() dto: CreatePromoCodeDto): Promise<PromoCode> {
    return this.promoCodesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all promo codes' })
  @ApiResponse({ status: 200, type: [PromoCode] })
  findAll(): Promise<PromoCode[]> {
    return this.promoCodesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get promo code by ID' })
  @ApiResponse({ status: 200, type: PromoCode })
  @ApiResponse({ status: 404, description: 'Not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string): Promise<PromoCode> {
    return this.promoCodesService.findOne(id);
  }
}
