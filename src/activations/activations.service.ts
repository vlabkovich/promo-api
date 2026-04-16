import {
  Injectable,
  NotFoundException,
  ConflictException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Activation } from './activation.entity';
import { PromoCode } from '../promo-codes/promo-code.entity';
import { CreateActivationDto } from './dto/create-activation.dto';

@Injectable()
export class ActivationsService {
  constructor(
    @InjectRepository(Activation)
    private readonly activationsRepo: Repository<Activation>,
    @InjectRepository(PromoCode)
    private readonly promoCodesRepo: Repository<PromoCode>,
    private readonly dataSource: DataSource,
  ) {}

  async activate(dto: CreateActivationDto): Promise<Activation> {
    return this.dataSource.transaction(async (manager) => {
      // Pessimistic write lock — prevents race condition on activation limit
      const promoCode = await manager.findOne(PromoCode, {
        where: { code: dto.code },
        lock: { mode: 'pessimistic_write' },
      });

      if (!promoCode) {
        throw new NotFoundException(`Promo code with code "${dto.code}" not found`);
      }

      // Check expiry
      if (new Date() > promoCode.expiresAt) {
        throw new UnprocessableEntityException('Promo code has expired');
      }

      // Check activation limit
      const activationCount = await manager.count(Activation, {
        where: { promoCodeId: promoCode.id },
      });

      if (activationCount >= promoCode.activationLimit) {
        throw new UnprocessableEntityException('Promo code activation limit has been reached');
      }

      // Check duplicate activation — DB unique index is the final guard,
      // but we give a clear error message here first
      const duplicate = await manager.findOne(Activation, {
        where: { promoCodeId: promoCode.id, email: dto.email },
      });

      if (duplicate) {
        throw new ConflictException(`Email "${dto.email}" has already activated this promo code`);
      }

      const activation = manager.create(Activation, {
        promoCodeId: promoCode.id,
        email: dto.email,
      });

      return manager.save(Activation, activation);
    });
  }

  async findByPromoCode(code: string): Promise<Activation[]> {
    const exists = await this.promoCodesRepo.findOne({
      where: { code },
    });
    if (!exists) {
      throw new NotFoundException(`Promo code with code "${code}" not found`);
    }
    return this.activationsRepo.find({
      where: { promoCodeId: exists.id },
      order: { activatedAt: 'DESC' },
    });
  }
}
