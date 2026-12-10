// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Order } from '../../domain/models/order.model';
import { OrdersRepository } from '../../domain/ports/orders.repository';

type OrderItem = Order['items'][number];

export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItem[];
  status?: string;
}

export class UpdateOrder {
  private readonly clock: () => Date;

  constructor(
    private readonly ordersRepository: OrdersRepository,
    clock?: () => Date,
  ) {
    this.clock = clock ?? (() => new Date());
  }

  async execute(id: string, patch: UpdateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private normalizeId(id: string): string {
    throw new Error('TODO(reto): normalizeId');
  }

  private assertHasChanges(patch: UpdateOrderInput): void {
    throw new Error('TODO(reto): assertHasChanges');
  }

  private normalizeCustomerName(customerName: string): string {
    throw new Error('TODO(reto): normalizeCustomerName');
  }

  private normalizeItems(items: Order['items']): Order['items'] {
    throw new Error('TODO(reto): normalizeItems');
  }

  private normalizeItem(item: OrderItem, index: number): OrderItem {
    throw new Error('TODO(reto): normalizeItem');
  }

  private normalizeStatus(status: Order['status']): Order['status'] {
    throw new Error('TODO(reto): normalizeStatus');
  }

  private calculateTotal(items: Order['items']): number {
    throw new Error('TODO(reto): calculateTotal');
  }

  private roundCurrency(value: number): number {
    throw new Error('TODO(reto): roundCurrency');
  }
}