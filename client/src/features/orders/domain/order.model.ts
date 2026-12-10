export interface OrderItem {
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  status: string;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export const ORDER_STATUSES = [
  'PENDING',
  'CONFIRMED',
  'IN_PREPARATION',
  'READY',
  'DELIVERED',
  'CANCELLED',
] as const;

export type KnownOrderStatus = (typeof ORDER_STATUSES)[number];
export type OrderStatus = string;

export const ORDER_STATUS = {
  pending: 'PENDING',
  confirmed: 'CONFIRMED',
  inPreparation: 'IN_PREPARATION',
  ready: 'READY',
  delivered: 'DELIVERED',
  cancelled: 'CANCELLED',
} as const;

export const ORDER_STATUS_OPTIONS: readonly OrderStatus[] = ORDER_STATUSES;

export const ORDER_STATUS_LABELS: Readonly<Record<string, string>> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  IN_PREPARATION: 'En preparación',
  READY: 'Lista',
  DELIVERED: 'Entregada',
  CANCELLED: 'Cancelada',
};

export function formatOrderStatus(status: string): string {
  const normalizedStatus = status.trim();

  if (normalizedStatus.length === 0) {
    return 'Sin estado';
  }

  const statusKey = normalizedStatus.replace(/[\s-]+/g, '_').toUpperCase();
  const knownLabel = ORDER_STATUS_LABELS[statusKey];

  if (knownLabel !== undefined) {
    return knownLabel;
  }

  return statusKey
    .toLowerCase()
    .split('_')
    .filter((word) => word.length > 0)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateOrderItemSubtotal(item: OrderItem): number {
  return roundCurrency(item.quantity * item.unitPrice);
}

export function calculateLineSubtotal(item: OrderItem): number {
  return calculateOrderItemSubtotal(item);
}

export function calculateOrderTotal(items: readonly OrderItem[]): number {
  const total = items.reduce(
    (accumulated, item) => accumulated + item.quantity * item.unitPrice,
    0,
  );

  return roundCurrency(total);
}

export function normalizeOrderItems(items: readonly OrderItem[]): OrderItem[] {
  return items.map((item) => ({
    productName: item.productName.trim(),
    quantity: item.quantity,
    unitPrice: item.unitPrice,
  }));
}

export function areOrderItemsEqual(
  firstItems: readonly OrderItem[],
  secondItems: readonly OrderItem[],
): boolean {
  if (firstItems.length !== secondItems.length) {
    return false;
  }

  return firstItems.every((firstItem, index) => {
    const secondItem = secondItems[index];

    return (
      firstItem.productName === secondItem.productName &&
      firstItem.quantity === secondItem.quantity &&
      firstItem.unitPrice === secondItem.unitPrice
    );
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.productName === 'string' &&
    isFiniteNumber(value.quantity) &&
    isFiniteNumber(value.unitPrice)
  );
}

export function isOrder(value: unknown): value is Order {
  if (!isRecord(value) || !Array.isArray(value.items)) {
    return false;
  }

  return (
    typeof value.id === 'string' &&
    typeof value.customerName === 'string' &&
    value.items.every(isOrderItem) &&
    typeof value.status === 'string' &&
    isFiniteNumber(value.totalAmount) &&
    typeof value.createdAt === 'string' &&
    typeof value.updatedAt === 'string'
  );
}