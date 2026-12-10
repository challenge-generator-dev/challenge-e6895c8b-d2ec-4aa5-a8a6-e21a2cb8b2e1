import { CreateOrder, InvalidOrderError } from '../application/use-cases/create-order.use-case';
import { CreateOrderInput } from '../domain/models/create-order-input.model';
import { Order } from '../domain/models/order.model';
import { OrdersRepository } from '../domain/ports/orders.repository';

type ExecutableCreateOrder = {
  execute(input: CreateOrderInput): Promise<Order>;
};

class InMemoryOrdersRepository {
  readonly created: Order[] = [];

  async create(order: Order): Promise<Order> {
    this.created.push(order);
    return order;
  }

  async list(): Promise<Order[]> {
    return [...this.created];
  }
}

function buildUseCase(repository: InMemoryOrdersRepository): ExecutableCreateOrder {
  const CreateOrderConstructor = CreateOrder as unknown as new (
    ordersRepository: OrdersRepository,
    idGenerator: () => string,
    clock: () => Date,
  ) => ExecutableCreateOrder;

  return new CreateOrderConstructor(
    repository as unknown as OrdersRepository,
    () => 'order-001',
    () => new Date('2026-01-15T10:00:00.000Z'),
  );
}

describe('CreateOrder', () => {
  it('crea una orden válida y confirma la persistencia', async () => {
    const repository = new InMemoryOrdersRepository();
    const useCase = buildUseCase(repository);
    const input: CreateOrderInput = {
      customerName: 'Ada Lovelace',
      items: [
        { productName: 'Teclado', quantity: 2, unitPrice: 10 },
        { productName: 'Mouse', quantity: 1, unitPrice: 5 },
      ],
    };

    const order = await useCase.execute(input);

    expect(repository.created).toHaveLength(1);
    expect(order).toEqual(repository.created[0]);
    expect(order.id).toBeTruthy();
    expect(order.customerName).toBe('Ada Lovelace');
    expect(order.items).toEqual(input.items);
    expect(order.totalAmount).toBe(25);
    expect(order.status).toBeTruthy();
    expect(Date.parse(order.createdAt)).not.toBeNaN();
    expect(Date.parse(order.updatedAt)).not.toBeNaN();
  });

  it('rechaza una orden inválida sin escribir', async () => {
    const invalidInputs: CreateOrderInput[] = [
      {
        customerName: '   ',
        items: [{ productName: 'Teclado', quantity: 1, unitPrice: 10 }],
      },
      {
        customerName: 'Ada Lovelace',
        items: [{ productName: 'Teclado', quantity: 0, unitPrice: 10 }],
      },
    ];

    for (const input of invalidInputs) {
      const repository = new InMemoryOrdersRepository();
      const useCase = buildUseCase(repository);

      await expect(useCase.execute(input)).rejects.toBeInstanceOf(InvalidOrderError);
      expect(repository.created).toHaveLength(0);
    }
  });
});