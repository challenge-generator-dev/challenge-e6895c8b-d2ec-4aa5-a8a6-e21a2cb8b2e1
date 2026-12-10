import {
  isOrderItem,
  normalizeOrderItems,
  type OrderItem,
} from './order.model';

export interface CreateOrderInput {
  customerName: string;
  items: OrderItem[];
}

export type CreateOrderRequest = CreateOrderInput;
export type CreateOrderInputItem = OrderItem;

export function createEmptyOrderItem(): OrderItem {
  return {
    productName: '',
    quantity: 1,
    unitPrice: 0,
  };
}

export function normalizeCreateOrderInput(input: CreateOrderInput): CreateOrderInput {
  return {
    customerName: input.customerName.trim(),
    items: normalizeOrderItems(input.items),
  };
}

export function buildCreateOrderInput(
  customerName: string,
  items: readonly OrderItem[],
): CreateOrderInput {
  return normalizeCreateOrderInput({
    customerName,
    items: items.map((item) => ({ ...item })),
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isCreateOrderInput(value: unknown): value is CreateOrderInput {
  if (!isRecord(value) || !Array.isArray(value.items)) {
    return false;
  }

  return typeof value.customerName === 'string' && value.items.every(isOrderItem);
}

export function hasCreateOrderItems(input: CreateOrderInput): boolean {
  return input.items.length > 0;
}

export function hasValidCreateOrderItems(input: CreateOrderInput): boolean {
  return input.items.every(
    (item) =>
      item.productName.trim().length > 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      Number.isFinite(item.unitPrice) &&
      item.unitPrice >= 0,
  );
}