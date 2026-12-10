import type { OrderItem } from './order.model';

// Entrada parcial para actualizar una orden existente. Solo los campos presentes se modifican.
export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItem[];
  status?: string;
}

// Campos que la actualización de una orden puede modificar. El id y createdAt nunca aparecen aquí.
export const UPDATABLE_ORDER_FIELDS: ReadonlyArray<keyof UpdateOrderInput> = [
  'customerName',
  'items',
  'status',
];

// Indica si la entrada trae al menos un campo modificable con un valor definido.
export function hasUpdatableFields(input: UpdateOrderInput): boolean {
  return UPDATABLE_ORDER_FIELDS.some((field) => input[field] !== undefined);
}