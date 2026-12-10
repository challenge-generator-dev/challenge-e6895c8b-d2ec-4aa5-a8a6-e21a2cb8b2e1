import {
  areOrderItemsEqual,
  normalizeOrderItems,
  type Order,
  type OrderItem,
  type OrderStatus,
} from './order.model';

export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItem[];
  status?: OrderStatus;
}

export interface EditableOrderValues {
  customerName: string;
  items: OrderItem[];
  status: OrderStatus;
}

export type UpdateOrderRequest = UpdateOrderInput;

export function buildUpdateOrderInput(values: EditableOrderValues): UpdateOrderInput {
  return {
    customerName: values.customerName.trim(),
    items: normalizeOrderItems(values.items),
    status: values.status.trim(),
  };
}

export function buildUpdateOrderInputFromOrder(order: Order): UpdateOrderInput {
  return {
    customerName: order.customerName,
    items: order.items.map((item) => ({ ...item })),
    status: order.status,
  };
}

export function buildPartialUpdateOrderInput(
  currentOrder: Order,
  nextValues: EditableOrderValues,
): UpdateOrderInput {
  const updateInput: UpdateOrderInput = {};
  const normalizedCustomerName = nextValues.customerName.trim();
  const normalizedItems = normalizeOrderItems(nextValues.items);
  const normalizedStatus = nextValues.status.trim();

  if (normalizedCustomerName !== currentOrder.customerName) {
    updateInput.customerName = normalizedCustomerName;
  }

  if (!areOrderItemsEqual(normalizedItems, currentOrder.items)) {
    updateInput.items = normalizedItems;
  }

  if (normalizedStatus !== currentOrder.status) {
    updateInput.status = normalizedStatus;
  }

  return updateInput;
}

export function hasUpdateOrderInputChanges(input: UpdateOrderInput): boolean {
  return (
    input.customerName !== undefined ||
    input.items !== undefined ||
    input.status !== undefined
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isUpdateOrderInput(value: unknown): value is UpdateOrderInput {
  if (!isRecord(value)) {
    return false;
  }

  const hasValidCustomerName =
    value.customerName === undefined || typeof value.customerName === 'string';
  const hasValidStatus = value.status === undefined || typeof value.status === 'string';
  const hasValidItems = value.items === undefined || Array.isArray(value.items);

  return hasValidCustomerName && hasValidStatus && hasValidItems;
}