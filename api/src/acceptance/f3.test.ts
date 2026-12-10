import { ListOrders } from '../application/use-cases/list-orders.use-case';
import { Order } from '../domain/models/order.model';
import { OrdersRepository } from '../domain/ports/orders.repository';

function buildOrder(id: string, createdAt: string): Order {
  return {
    id,
    customerName: `Cliente ${id}`,
    items: [{ productName: 'Producto de prueba', quantity: 1, unitPrice: 1000 }],
    status: 'PENDING' as Order['status'],
    totalAmount: 1000,
    createdAt,
    updatedAt: createdAt,
  };
}

describe('ListOrders', () => {
  it('devuelve las ordenes con orden determinista', async () => {
    const source = [
      buildOrder('order-001', '2026-01-10T10:00:00.000Z'),
      buildOrder('order-002', '2026-03-10T10:00:00.000Z'),
      buildOrder('order-003', '2026-02-10T10:00:00.000Z'),
    ];
    const repository = {
      list: async (): Promise<Order[]> => source,
    };
    const useCase = new ListOrders(repository as unknown as OrdersRepository);

    const result = await useCase.execute();

    expect(result.map((order) => order.id)).toEqual([
      'order-002',
      'order-003',
      'order-001',
    ]);
    expect(source.map((order) => order.id)).toEqual([
      'order-001',
      'order-002',
      'order-003',
    ]);
    expect(result).not.toBe(source);
  });

  it('propaga un fallo de lectura', async () => {
    const storageError = new Error('DynamoDB no está disponible.');
    storageError.name = 'OrdersStorageError';

    const repository = {
      list: async (): Promise<Order[]> => {
        throw storageError;
      },
    };
    const useCase = new ListOrders(repository as unknown as OrdersRepository);

    await expect(useCase.execute()).rejects.toBe(storageError);
  });
});