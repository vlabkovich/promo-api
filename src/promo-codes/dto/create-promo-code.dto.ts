import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, Min, Max, IsDateString, Length, Matches } from 'class-validator';

export class CreatePromoCodeDto {
  @ApiProperty({ example: 'SUMMER25', description: 'Unique promo code string' })
  @IsString()
  @Length(3, 64)
  @Matches(/^[A-Z0-9_-]+$/, { message: 'code must be uppercase alphanumeric' })
  code: string;

  @ApiProperty({ example: 25, description: 'Discount percentage (1–100)' })
  @IsInt()
  @Min(1)
  @Max(100)
  discount: number;

  @ApiProperty({ example: 100, description: 'Maximum number of activations' })
  @IsInt()
  @Min(1)
  activationLimit: number;

  @ApiProperty({ example: '2025-12-31T23:59:59Z', description: 'Expiry date (ISO 8601)' })
  @IsDateString()
  expiresAt: string;
}
