// Puerto de salida de órdenes: el dominio define el contrato y la infraestructura lo implementa.
// Regla de dependencia: este archivo no importa NestJS, AWS SDK ni DynamoDB.

import { OrderKey } from '../models/order-key.model';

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

export interface CreateOrderInput {
  customerName: string;
  items: OrderItem[];
}

export interface OrdersRepository {
  create(order: Order): Promise<Order>;
  findById(key: OrderKey): Promise<Order | null>;
  list(): Promise<Order[]>;
  update(order: Order): Promise<Order>;
  delete(key: OrderKey): Promise<void>;
}