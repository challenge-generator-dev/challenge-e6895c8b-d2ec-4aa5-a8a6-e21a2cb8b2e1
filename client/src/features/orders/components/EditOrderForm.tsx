import type { ReactElement } from 'react';
import type { Order } from '../domain/order.model';
import type { OrdersGateway } from '../domain/orders-gateway';

// Formulario de edición de una orden existente.
// Carga la orden por id a través del puerto OrdersGateway, permite editar
// cliente, artículos y estado, y guarda con updateOrder.
export interface EditOrderFormProps {
  readonly orderId: string;
  readonly gateway: OrdersGateway;
  readonly onSaved?: (order: Order) => void;
}

export function EditOrderForm(props: EditOrderFormProps): ReactElement {
  // TODO(reto): EditOrderForm
  throw new Error('TODO(reto): EditOrderForm');
}