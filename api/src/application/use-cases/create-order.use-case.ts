// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'node:crypto';

import { CreateOrderInput, Order, OrderItem, OrdersRepository } from '../../domain/ports/orders.repository';

export type OrderIdGenerator = () => string;
export type OrderClock = () => Date;

// Error de dominio para entradas de orden que no cumplen las reglas de negocio.
export class InvalidOrderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidOrderError';
  }
}

const DEFAULT_ORDER_STATUS = 'PENDING';

interface NormalizedOrderInput {
  customerName: string;
  items: OrderItem[];
}

export class CreateOrder {
  private readonly nextId: OrderIdGenerator;
  private readonly clock: OrderClock;

  constructor(
    private readonly ordersRepository: OrdersRepository,
    idGenerator: OrderIdGenerator | { next(): string } = () => randomUUID(),
    clock: OrderClock | { now(): Date } = () => new Date(),
  ) {
    this.nextId = typeof idGenerator === 'function' ? idGenerator : () => idGenerator.next();
    this.clock = typeof clock === 'function' ? clock : () => clock.now();
  }

  async execute(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private normalize(input: CreateOrderInput): NormalizedOrderInput {
    throw new Error('TODO(reto): normalize');
  }

  private normalizeItem(item: OrderItem, index: number): OrderItem {
    throw new Error('TODO(reto): normalizeItem');
  }

  private calculateTotal(items: OrderItem[]): number {
    throw new Error('TODO(reto): calculateTotal');
  }
}