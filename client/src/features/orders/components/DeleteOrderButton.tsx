// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ReactElement } from 'react';

import type { Order } from '../domain/order.model';
import type { OrdersGateway } from '../domain/orders-gateway';

export interface DeleteOrderButtonProps {
  readonly order: Order;
  readonly gateway: OrdersGateway;
  readonly onDeleted?: (orderId: string) => void;
  readonly disabled?: boolean;
}

export function DeleteOrderButton(
  props: DeleteOrderButtonProps,
): ReactElement {
  throw new Error('TODO(reto): DeleteOrderButton');
}