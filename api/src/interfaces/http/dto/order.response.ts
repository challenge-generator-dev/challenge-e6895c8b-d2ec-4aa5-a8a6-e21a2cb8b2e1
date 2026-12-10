/**
 * Contratos de salida HTTP del recurso de órdenes.
 *
 * Estos tipos son la frontera pública de la API: describen exactamente lo que
 * un cliente puede consumir y aíslan al dominio de la forma en que DynamoDB
 * almacena los atributos. Ningún campo interno de persistencia debe agregarse
 * aquí, aunque exista en la tabla.
 */
export class OrderItemResponse {
  readonly productName: string;
  readonly quantity: number;
  readonly unitPrice: number;

  constructor(productName: string, quantity: number, unitPrice: number) {
    this.productName = productName;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
  }
}

export class OrderResponse {
  readonly id: string;
  readonly customerName: string;
  readonly items: OrderItemResponse[];
  readonly status: string;
  readonly totalAmount: number;
  readonly createdAt: string;
  readonly updatedAt: string;

  constructor(
    id: string,
    customerName: string,
    items: OrderItemResponse[],
    status: string,
    totalAmount: number,
    createdAt: string,
    updatedAt: string,
  ) {
    this.id = id;
    this.customerName = customerName;
    this.items = items;
    this.status = status;
    this.totalAmount = totalAmount;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}