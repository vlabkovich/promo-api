import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PromoCode } from './promo-code.entity';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';

@Injectable()
export class PromoCodesService {
  constructor(
    @InjectRepository(PromoCode)
    private readonly promoCodesRepo: Repository<PromoCode>,
  ) {}

  async create(dto: CreatePromoCodeDto): Promise<PromoCode> {
    const existing = await this.promoCodesRepo.findOne({
      where: { code: dto.code },
    });
    if (existing) {
      throw new ConflictException(`Promo code "${dto.code}" already exists`);
    }

    const promoCode = this.promoCodesRepo.create({
      ...dto,
      expiresAt: new Date(dto.expiresAt),
    });
    return this.promoCodesRepo.save(promoCode);
  }

  async findAll(): Promise<PromoCode[]> {
    return this.promoCodesRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<PromoCode> {
    const promoCode = await this.promoCodesRepo.findOne({ where: { id } });
    if (!promoCode) {
      throw new NotFoundException(`Promo code with id "${id}" not found`);
    }
    return promoCode;
  }
}
