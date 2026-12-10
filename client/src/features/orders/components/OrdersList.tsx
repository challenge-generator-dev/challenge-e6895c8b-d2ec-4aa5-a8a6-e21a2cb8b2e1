// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ReactElement } from 'react';

import type { Order } from '../domain/order.model';
import type { OrdersGateway } from '../domain/orders-gateway';

export interface OrdersListProps {
  readonly gateway: OrdersGateway;
  readonly refreshToken?: number;
  readonly onEditOrder?: (order: Order) => void;
  readonly onDeleted?: (orderId: string) => void;
}

export function OrdersList(_props: OrdersListProps): ReactElement {
  throw new Error('TODO(reto): OrdersList');
}