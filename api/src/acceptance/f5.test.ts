import { DeleteOrder } from '../application/use-cases/delete-order.use-case';
import { Order } from '../domain/models/order.model';
import { OrderKey } from '../domain/models/order-key.model';
import { OrdersRepository } from '../domain/ports/orders.repository';

// Doble en memoria del repositorio: registra las búsquedas y las eliminaciones
// para verificar el comportamiento del caso de uso sin tocar DynamoDB.
class DeleteOrderRepositoryDouble {
  readonly lookups: OrderKey[] = [];
  readonly deletions: OrderKey[] = [];

  constructor(private storedOrder: Order | null) {}

  async findById(key: OrderKey): Promise<Order | null> {
    this.lookups.push(key);

    if (this.storedOrder !== null && this.storedOrder.id === key.id) {
      return this.storedOrder;
    }

    return null;
  }

  async delete(key: OrderKey): Promise<void> {
    this.deletions.push(key);
    this.storedOrder = null;
  }
}

function buildOrder(): Order {
  return {
    id: 'order-001',
    customerName: 'Katherine Johnson',
    items: [{ productName: 'Calculadora', quantity: 1, unitPrice: 80000 }],
    status: 'PENDING' as Order['status'],
    totalAmount: 80000,
    createdAt: '2026-01-15T10:00:00.000Z',
    updatedAt: '2026-01-15T10:00:00.000Z',
  };
}

describe('DeleteOrder', () => {
  it('elimina una orden existente', async () => {
    const repository = new DeleteOrderRepositoryDouble(buildOrder());
    const useCase = new DeleteOrder(repository as unknown as OrdersRepository);

    await expect(useCase.execute('order-001')).resolves.toBeUndefined();

    expect(repository.lookups).toEqual([{ id: 'order-001' }]);
    expect(repository.deletions).toEqual([{ id: 'order-001' }]);
    expect(repository.deletions).toHaveLength(1);
  });

  it('rechaza eliminar una orden inexistente', async () => {
    const repository = new DeleteOrderRepositoryDouble(null);
    const useCase = new DeleteOrder(repository as unknown as OrdersRepository);

    await expect(useCase.execute('order-inexistente')).rejects.toThrow();

    expect(repository.lookups).toEqual([{ id: 'order-inexistente' }]);
    expect(repository.deletions).toHaveLength(0);
  });
});