import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Activation } from './activation.entity';
import { PromoCode } from '../promo-codes/promo-code.entity';
import { ActivationsService } from './activations.service';
import { ActivationsController } from './activations.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Activation, PromoCode])],
  controllers: [ActivationsController],
  providers: [ActivationsService],
})
export class ActivationsModule {}
