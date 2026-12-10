import type { CreateOrderInput } from './create-order-input.model';
import type { Order } from './order.model';
import type { UpdateOrderInput } from './update-order-input.model';

/**
 * Puerto de salida para las operaciones de órdenes.
 *
 * Los componentes dependen de este contrato y no de fetch, de la URL base ni
 * de la forma en que el adaptador HTTP serializa los errores.
 */
export interface OrdersGateway {
  list(): Promise<Order[]>;
  create(input: CreateOrderInput): Promise<Order>;
  update(id: string, input: UpdateOrderInput): Promise<Order>;
  remove(id: string): Promise<void>;

  listOrders(): Promise<Order[]>;
  createOrder(input: CreateOrderInput): Promise<Order>;
  updateOrder(id: string, input: UpdateOrderInput): Promise<Order>;
  deleteOrder(id: string): Promise<void>;
}

export type OrdersGatewayPort = OrdersGateway;

export type ListOrdersOperation = () => Promise<Order[]>;
export type CreateOrderOperation = (input: CreateOrderInput) => Promise<Order>;
export type UpdateOrderOperation = (
  id: string,
  input: UpdateOrderInput,
) => Promise<Order>;
export type RemoveOrderOperation = (id: string) => Promise<void>;

export interface OrdersGatewayOperations {
  readonly list: ListOrdersOperation;
  readonly create: CreateOrderOperation;
  readonly update: UpdateOrderOperation;
  readonly remove: RemoveOrderOperation;
}