import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { PromoCode } from '../promo-codes/promo-code.entity';

@Entity('activations')
// Composite unique index — one email per promo code, enforced at DB level
@Index(['promoCodeId', 'email'], { unique: true })
export class Activation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  promoCodeId: string;

  @Column({ type: 'varchar', length: 254 })
  email: string;

  @CreateDateColumn({ type: 'timestamptz' })
  activatedAt: Date;

  @ManyToOne(() => PromoCode, (promoCode) => promoCode.activations, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'promoCodeId' })
  promoCode: PromoCode;
}
