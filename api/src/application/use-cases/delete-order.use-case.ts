// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrdersRepository } from '../../domain/ports/orders.repository';

export class DeleteOrder {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  async execute(id: string): Promise<void> {
    throw new Error('TODO(reto): execute');
  }

  private normalizeId(id: string): string {
    throw new Error('TODO(reto): normalizeId');
  }
}