import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length, Matches } from 'class-validator';

export class CreateActivationDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'SUMMER25', description: 'Promo code string' })
  @IsString()
  @Length(3, 64)
  @Matches(/^[A-Z0-9_-]+$/, { message: 'code must be uppercase alphanumeric' })
  code: string;
}