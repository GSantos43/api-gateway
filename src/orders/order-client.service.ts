import { Injectable, OnModuleDestroy } from '@nestjs/common';
import {
  ClientProxy,
  ClientProxyFactory,
  Transport,
} from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateOrderDto } from '../dtos/order/create-order.dto.js';

@Injectable()
export class OrderClientService implements OnModuleDestroy {
  private readonly client: ClientProxy;

  constructor() {
    const url = process.env.RABBITMQ_URL;

    if (!url) throw new Error('RABBITMQ_URL must be configured');

    this.client = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [url],
        queue: 'order_queue',
        queueOptions: { durable: true },
      },
    });
  }

  create(data: CreateOrderDto){ 
    return firstValueFrom(this.client.send('order.create', data));
  }

  get(id?: string){
    return firstValueFrom(this.client.send('order.get', id ? id : ''))
  }

  async onModuleDestroy() {
    await this.client.close();
  }
}
