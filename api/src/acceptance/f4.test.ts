import { UpdateOrder } from '../application/use-cases/update-order.use-case';
import { Order } from '../domain/models/order.model';
import { OrderKey } from '../domain/models/order-key.model';
import { UpdateOrderInput } from '../domain/models/update-order-input.model';
import { OrdersRepository } from '../domain/ports/orders.repository';

class UpdateOrderRepositoryDouble {
  readonly lookups: OrderKey[] = [];
  readonly updates: Order[] = [];

  constructor(private storedOrder: Order | null) {}

  async findById(key: OrderKey): Promise<Order | null> {
    this.lookups.push(key);

    if (this.storedOrder !== null && this.storedOrder.id === key.id) {
      return this.storedOrder;
    }

    return null;
  }

  async update(order: Order): Promise<Order> {
    this.updates.push(order);
    this.storedOrder = order;
    return order;
  }
}

async function captureRejection(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise;
  } catch (error) {
    return error;
  }
  throw new Error('Se esperaba un rechazo y la promesa se resolvió');
}

function buildOrder(): Order {
  return {
    id: 'order-001',
    customerName: 'Ada Lovelace',
    items: [{ productName: 'Libro', quantity: 1, unitPrice: 50000 }],
    status: 'PENDING' as Order['status'],
    totalAmount: 50000,
    createdAt: '2026-01-15T10:00:00.000Z',
    updatedAt: '2026-01-15T10:00:00.000Z',
  };
}

describe('UpdateOrder', () => {
  it('actualiza campos permitidos de una orden existente', async () => {
    const original = buildOrder();
    const repository = new UpdateOrderRepositoryDouble(original);
    const useCase = new UpdateOrder(
      repository as unknown as OrdersRepository,
      () => new Date('2026-02-20T12:30:00.000Z'),
    );
    const patch: UpdateOrderInput = {
      customerName: '  Grace Hopper  ',
      items: [{ productName: 'Compilador', quantity: 2, unitPrice: 75000 }],
      status: 'CONFIRMED' as UpdateOrderInput['status'],
    };

    const result = await useCase.execute('order-001', patch);

    expect(result.id).toBe(original.id);
    expect(result.createdAt).toBe(original.createdAt);
    expect(result.customerName).toBe('Grace Hopper');
    expect(result.status).toBe('CONFIRMED');
    expect(result.totalAmount).toBe(150000);
    expect(result.updatedAt).toBe('2026-02-20T12:30:00.000Z');
    expect(repository.lookups).toEqual([{ id: 'order-001' }]);
    expect(repository.updates).toHaveLength(1);
    expect(repository.updates[0]).toEqual(result);
  });

  it('rechaza actualizar una orden inexistente', async () => {
    const repository = new UpdateOrderRepositoryDouble(null);
    const useCase = new UpdateOrder(repository as unknown as OrdersRepository);
    const patch: UpdateOrderInput = {
      status: 'CANCELLED' as UpdateOrderInput['status'],
    };

    const error = await captureRejection(useCase.execute('order-inexistente', patch));

    expect(error).toBeInstanceOf(Error);
    expect((error as Error).name).toBe('OrderNotFoundError');
    expect(repository.lookups).toEqual([{ id: 'order-inexistente' }]);
    expect(repository.updates).toHaveLength(0);
  });
});