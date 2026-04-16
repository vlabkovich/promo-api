import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ActivationsService } from './activations.service';
import { CreateActivationDto } from './dto/create-activation.dto';
import { Activation } from './activation.entity';

@ApiTags('activations')
@Controller('activations')
export class ActivationsController {
  constructor(private readonly activationsService: ActivationsService) {}

  @Post()
  @ApiOperation({ summary: 'Activate a promo code for an email' })
  @ApiResponse({ status: 201, type: Activation })
  @ApiResponse({ status: 404, description: 'Promo code not found' })
  @ApiResponse({ status: 409, description: 'Email already used this code' })
  @ApiResponse({ status: 422, description: 'Expired or limit reached' })
  activate(@Body() dto: CreateActivationDto): Promise<Activation> {
    return this.activationsService.activate(dto);
  }

  @Get('promo-code/:code')
  @ApiOperation({ summary: 'List activations for a promo code' })
  @ApiResponse({ status: 200, type: [Activation] })
  findByPromoCode(@Param('code') code: string): Promise<Activation[]> {
    return this.activationsService.findByPromoCode(code);
  }
}
