import { Injectable } from '@nestjs/common';
import { Order } from '../../../domain/models/order.model';
import { OrderItemResponse, OrderResponse } from '../dto/order.response';

type OrderItemSnapshot = Order['items'][number];

/**
 * Traduce el modelo de dominio al contrato HTTP de órdenes.
 *
 * El presenter copia únicamente campos públicos: aunque el adaptador de
 * persistencia entregue una orden con atributos adicionales, la respuesta no
 * los expone. También normaliza números y fechas para que el cliente reciba
 * valores estables aunque el origen tenga representaciones distintas.
 */
@Injectable()
export class OrderPresenter {
  toResponse(order: Order): OrderResponse {
    return new OrderResponse(
      order.id,
      order.customerName,
      this.toItems(order.items),
      order.status,
      this.toAmount(order.totalAmount),
      this.toIsoDate(order.createdAt),
      this.toIsoDate(order.updatedAt),
    );
  }

  toResponseList(orders: Order[]): OrderResponse[] {
    if (!Array.isArray(orders)) {
      return [];
    }
    return orders.map((order) => this.toResponse(order));
  }

  private toItems(items: Order['items']): OrderItemResponse[] {
    if (!Array.isArray(items)) {
      return [];
    }
    return items.map((item) => this.toItem(item));
  }

  private toItem(item: OrderItemSnapshot): OrderItemResponse {
    return new OrderItemResponse(
      item.productName,
      this.toInteger(item.quantity),
      this.toAmount(item.unitPrice),
    );
  }

  private toAmount(value: unknown): number {
    const parsed = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(parsed)) {
      return 0;
    }
    return Math.round(parsed * 100) / 100;
  }

  private toInteger(value: unknown): number {
    const parsed = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(parsed) ? Math.trunc(parsed) : 0;
  }

  private toIsoDate(value: unknown): string {
    if (value instanceof Date) {
      return value.toISOString();
    }
    if (typeof value === 'string') {
      return value;
    }
    if (value === null || value === undefined) {
      return '';
    }
    return String(value);
  }
}