import type { ReactElement } from 'react';
import type { OrdersGateway } from '../domain/orders-gateway';

// Superficie de práctica: el formulario de creación de órdenes. Implementa el
// estado del formulario, la validación y el envío a través de `gateway.createOrder`.
export function CreateOrderForm({
  gateway,
}: {
  gateway: OrdersGateway;
}): ReactElement {
  throw new Error('TODO(reto): CreateOrderForm');
}