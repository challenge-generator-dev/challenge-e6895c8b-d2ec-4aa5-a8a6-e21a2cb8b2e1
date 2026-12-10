import {
  DeleteCommand,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';

import { Order } from '../domain/models/order.model';
import { DynamoOrdersRepository } from '../infrastructure/persistence/dynamodb/dynamo-orders.repository';

process.env.AWS_REGION = process.env.AWS_REGION ?? 'us-east-1';
process.env.AWS_DEFAULT_REGION = process.env.AWS_DEFAULT_REGION ?? 'us-east-1';
process.env.ORDERS_TABLE_NAME = process.env.ORDERS_TABLE_NAME ?? 'orders';
process.env.DYNAMODB_TABLE_NAME = process.env.DYNAMODB_TABLE_NAME ?? 'orders';

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const conditionalCheckFailed = (): Error => {
  const error = new Error('The conditional request failed');
  error.name = 'ConditionalCheckFailedException';
  return error;
};

class FakeOrdersDocumentClient {
  private readonly items = new Map<string, Record<string, unknown>>();

  readonly commands: unknown[] = [];
  pageSize: number | undefined;
  failNext: Error | undefined;
  putAttempts = 0;
  scanCount = 0;

  async send(command: any): Promise<any> {
    this.commands.push(command);

    if (this.failNext) {
      const failure = this.failNext;
      this.failNext = undefined;
      throw failure;
    }

    const name = command?.constructor?.name ?? '';

    if (command instanceof PutCommand || name === 'PutCommand' || name === 'PutItemCommand') {
      return this.put(command.input);
    }
    if (command instanceof GetCommand || name === 'GetCommand' || name === 'GetItemCommand') {
      return this.get(command.input);
    }
    if (command instanceof ScanCommand || name === 'ScanCommand') {
      return this.scan(command.input);
    }
    if (command instanceof UpdateCommand || name === 'UpdateCommand' || name === 'UpdateItemCommand') {
      return this.update(command.input);
    }
    if (command instanceof DeleteCommand || name === 'DeleteCommand' || name === 'DeleteItemCommand') {
      return this.remove(command.input);
    }

    throw new Error('Comando no soportado por el doble: ' + name);
  }

  private put(input: any): Record<string, unknown> {
    this.putAttempts += 1;
    const item = { ...(input.Item as Record<string, unknown>) };
    const id = this.identityOfItem(item);
    if (!id) {
      throw new Error('El item persistido no tiene identidad reconocible.');
    }

    const exists = this.items.has(id);
    const condition = String(input.ConditionExpression ?? '');
    const requiresAbsence = condition.includes('attribute_not_exists');
    const requiresPresence = condition.includes('attribute_exists') && !requiresAbsence;

    if (requiresAbsence && exists) {
      throw conditionalCheckFailed();
    }
    if (requiresPresence && !exists) {
      throw conditionalCheckFailed();
    }

    this.items.set(id, item);
    return {};
  }

  private get(input: any): Record<string, unknown> {
    const item = this.items.get(this.identityOfKey(input.Key));
    return item ? { Item: clone(item) } : {};
  }

  private scan(input: any): Record<string, unknown> {
    this.scanCount += 1;
    const all = Array.from(this.items.values());
    const start = this.cursorOf(input.ExclusiveStartKey);
    const limit = this.pageSize ?? (typeof input.Limit === 'number' ? input.Limit : all.length || 1);
    const page = all.slice(start, start + limit);
    const end = start + page.length;
    const response: Record<string, unknown> = {
      Items: page.map((item) => clone(item)),
      Count: page.length,
    };

    if (end < all.length) {
      response.LastEvaluatedKey = { cursor: String(end) };
    }
    return response;
  }

  private update(input: any): Record<string, unknown> {
    const id = this.identityOfKey(input.Key);
    const current = this.items.get(id);
    const condition = String(input.ConditionExpression ?? '');
    const requiresPresence = condition.includes('attribute_exists');

    if (requiresPresence && !current) {
      throw conditionalCheckFailed();
    }

    const next: Record<string, unknown> = current
      ? clone(current)
      : { ...(input.Key as Record<string, unknown>) };
    this.applyUpdateExpression(next, input);
    this.items.set(id, next);
    return { Attributes: clone(next) };
  }

  private remove(input: any): Record<string, unknown> {
    const id = this.identityOfKey(input.Key);
    const exists = this.items.has(id);
    const condition = String(input.ConditionExpression ?? '');

    if (condition.includes('attribute_exists') && !exists) {
      throw conditionalCheckFailed();
    }

    this.items.delete(id);
    return {};
  }

  private applyUpdateExpression(target: Record<string, unknown>, input: any): void {
    const expression = String(input.UpdateExpression ?? '');
    const names = (input.ExpressionAttributeNames ?? {}) as Record<string, string>;
    const values = (input.ExpressionAttributeValues ?? {}) as Record<string, unknown>;

    const setMatch = /SET\s+([^]+?)(?:\s+REMOVE|\s+ADD|\s+DELETE|$)/i.exec(expression);
    if (setMatch) {
      for (const assignment of this.splitAssignments(setMatch[1])) {
        const separator = assignment.indexOf('=');
        if (separator < 0) {
          continue;
        }
        const rawAttribute = assignment.slice(0, separator).trim();
        const rawValue = assignment.slice(separator + 1).trim();
        const attribute = names[rawAttribute] ?? rawAttribute.replace(/^#/, '');
        target[attribute] = this.resolveOperand(rawValue, values, target);
      }
    }

    const removeMatch = /REMOVE\s+([^]+?)(?:\s+SET|\s+ADD|\s+DELETE|$)/i.exec(expression);
    if (removeMatch) {
      for (const rawAttribute of removeMatch[1].split(',')) {
        const trimmed = rawAttribute.trim();
        const attribute = names[trimmed] ?? trimmed.replace(/^#/, '');
        delete target[attribute];
      }
    }
  }

  private splitAssignments(expression: string): string[] {
    const parts: string[] = [];
    let depth = 0;
    let current = '';

    for (const character of expression) {
      if (character === '(') {
        depth += 1;
      } else if (character === ')') {
        depth -= 1;
      }

      if (character === ',' && depth === 0) {
        parts.push(current);
        current = '';
        continue;
      }
      current += character;
    }

    if (current.trim()) {
      parts.push(current);
    }
    return parts;
  }

  private resolveOperand(
    operand: string,
    values: Record<string, unknown>,
    target: Record<string, unknown>,
  ): unknown {
    const value = operand.trim();

    if (value.startsWith(':')) {
      return clone(values[value]);
    }

    const ifNotExists = /^if_not_exists\(\s*([^,]+),\s*([^)]+)\)$/i.exec(value);
    if (ifNotExists) {
      const attribute = ifNotExists[1].trim().replace(/^#/, '');
      return attribute in target
        ? target[attribute]
        : this.resolveOperand(ifNotExists[2], values, target);
    }

    return value;
  }

  private cursorOf(key: unknown): number {
    if (!key || typeof key !== 'object') {
      return 0;
    }
    const parsed = Number((key as Record<string, unknown>).cursor);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  private identityOfItem(item: Record<string, unknown>): string {
    return this.identityOfKey(item);
  }

  private identityOfKey(key: Record<string, unknown> | undefined): string {
    if (!key || typeof key !== 'object') {
      return '';
    }

    const entries = Object.entries(key).map(([name, value]) => ({
      name,
      value: String(value),
    }));

    const hashed = entries.find((entry) => entry.value.includes('#'));
    if (hashed) {
      return hashed.value.slice(hashed.value.indexOf('#') + 1);
    }

    const idEntry = entries.find((entry) =>
      ['id', 'orderid'].includes(entry.name.toLowerCase()),
    );
    if (idEntry) {
      return idEntry.value;
    }

    return entries.length > 0 ? entries[0].value : '';
  }
}

const buildOrder = (overrides: Partial<Order> = {}): Order => {
  const order: Order = {
    id: 'order-001',
    customerName: 'Ana Pérez',
    items: [
      { productName: 'Teclado mecánico', quantity: 1, unitPrice: 91 },
      { productName: 'Mouse', quantity: 1, unitPrice: 20 },
    ],
    status: 'PENDING',
    totalAmount: 111,
    createdAt: '2025-01-01T10:00:00.000Z',
    updatedAt: '2025-01-01T10:00:00.000Z',
  };
  return { ...order, ...overrides };
};

const buildRepository = (client: FakeOrdersDocumentClient): any => {
  const Repository = DynamoOrdersRepository as unknown as new (...args: unknown[]) => any;
  const config = {
    tableName: 'orders',
    ordersTableName: 'orders',
    region: 'us-east-1',
    get: (key: string) => (key.toLowerCase().includes('table') ? 'orders' : undefined),
  };
  const arity = (DynamoOrdersRepository as unknown as { length: number }).length;
  return arity >= 2 ? new Repository(client, config) : new Repository(client);
};

describe('DynamoOrdersRepository', () => {
  it('ejecuta el ciclo CRUD con claves consistentes', async () => {
    const client = new FakeOrdersDocumentClient();
    const repository = buildRepository(client);
    const order = buildOrder();

    await repository.create(order);

    const found = await repository.findById(order.id);
    expect(found).toMatchObject({
      id: order.id,
      customerName: order.customerName,
      totalAmount: order.totalAmount,
    });

    await repository.update({
      ...order,
      status: 'CONFIRMED',
      updatedAt: '2025-01-02T10:00:00.000Z',
    });

    const afterUpdate = await repository.findById(order.id);
    expect(afterUpdate).toMatchObject({ id: order.id, status: 'CONFIRMED' });

    await repository.delete(order.id);

    const afterDelete = await repository.findById(order.id);
    expect(afterDelete ?? null).toBeNull();
  });

  it('pagina la lectura sin perder ordenes', async () => {
    const client = new FakeOrdersDocumentClient();
    const repository = buildRepository(client);
    const orders = Array.from({ length: 5 }, (_, index) =>
      buildOrder({
        id: 'order-' + (index + 1),
        customerName: 'Cliente ' + (index + 1),
        createdAt: '2025-01-0' + (index + 1) + 'T10:00:00.000Z',
        updatedAt: '2025-01-0' + (index + 1) + 'T10:00:00.000Z',
      }),
    );

    for (const order of orders) {
      await repository.create(order);
    }

    client.pageSize = 2;
    const result = (await repository.list()) as Order[];
    const ids = result.map((order) => order.id).sort();

    expect(ids).toEqual(orders.map((order) => order.id).sort());
    expect(new Set(ids).size).toBe(orders.length);
    expect(client.scanCount).toBeGreaterThan(1);
  });

  it('traduce una orden duplicada', async () => {
    const client = new FakeOrdersDocumentClient();
    const repository = buildRepository(client);
    const order = buildOrder();

    await repository.create(order);

    let captured: unknown;
    try {
      await repository.create(order);
    } catch (error) {
      captured = error;
    }

    expect(captured).toBeDefined();
    const message = captured instanceof Error ? captured.message : String(captured);
    const isDuplicate =
      (captured instanceof Error && captured.name === 'OrderAlreadyExistsError') ||
      (captured instanceof Error && captured.name === 'OrderConflictError') ||
      /already exists|ya existe|duplicad|conflict|conflicto/i.test(message);

    expect(isDuplicate).toBe(true);
    expect(client.putAttempts).toBe(2);
  });

  it('traduce la indisponibilidad de DynamoDB', async () => {
    const failures = [
      Object.assign(new Error('Request timed out'), { name: 'TimeoutError' }),
      Object.assign(new Error('Rate exceeded'), { name: 'ThrottlingException' }),
    ];

    for (const failure of failures) {
      const client = new FakeOrdersDocumentClient();
      const repository = buildRepository(client);
      client.failNext = failure;

      let captured: unknown;
      try {
        await repository.list();
      } catch (error) {
        captured = error;
      }

      expect(captured).toBeInstanceOf(Error);
      const retryable =
        (captured as { retryable?: boolean }).retryable ??
        (captured as { isRetryable?: boolean }).isRetryable;
      expect(retryable).toBe(true);

      const message = captured instanceof Error ? captured.message : String(captured);
      expect(message).not.toMatch(/AKIA|secret|credential/i);
    }
  });
});