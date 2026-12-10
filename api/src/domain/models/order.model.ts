// Modelo del dominio de ordenes. No depende de NestJS, AWS ni DynamoDB.
// El puerto OrdersRepository vive en el dominio: la infraestructura lo implementa.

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

export interface OrderKey {
  id: string;
}

export interface OrdersRepository {
  create(order: Order): Promise<Order>;
  findById(key: OrderKey): Promise<Order | null>;
  list(): Promise<Order[]>;
  update(order: Order): Promise<Order>;
  delete(key: OrderKey): Promise<void>;
}