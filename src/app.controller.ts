import { Body, Controller, Get, Logger, Param, Post } from '@nestjs/common';
import { CreateOrderDto } from './dtos/order/create-order.dto.js';
import { OrderClientService } from './orders/order-client.service.js';

@Controller('api/v1')
export class AppController {
  logger = new Logger(AppController.name);

  constructor(private readonly orders: OrderClientService) {}

  @Post('order')
  createOrder(@Body() body: CreateOrderDto) {
    return this.orders.create(body);
  }

  @Get('order/:id')
  getOrder(@Param() id?: string) {
    this.logger.verbose(`Searching Order: `, id);
    return this.orders.get(id);
  }
}
