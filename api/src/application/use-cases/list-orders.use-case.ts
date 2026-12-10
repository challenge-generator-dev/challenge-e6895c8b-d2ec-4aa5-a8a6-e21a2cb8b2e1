// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { Order } from '../../domain/models/order.model';
import { OrdersRepository } from '../../domain/ports/orders.repository';

type OrdersReader = {
  list?: () => Promise<Order[]>;
  findAll?: () => Promise<Order[]>;
  listOrders?: () => Promise<Order[]>;
};

@Injectable()
export class ListOrders {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  async execute(): Promise<Order[]> {
    throw new Error('TODO(reto): execute');
  }

  private async readOrders(): Promise<Order[]> {
    throw new Error('TODO(reto): readOrders');
  }

  private sortByCreatedAtDescending(orders: Order[]): Order[] {
    throw new Error('TODO(reto): sortByCreatedAtDescending');
  }
}