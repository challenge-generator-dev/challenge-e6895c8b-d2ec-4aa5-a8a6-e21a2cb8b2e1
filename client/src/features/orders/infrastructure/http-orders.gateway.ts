import {
  HttpJsonClient,
  HttpJsonError,
  HttpNetworkError,
} from '../../../shared/lib/http-json-client';
import { isOrder, type Order } from '../domain/order.model';
import type { CreateOrderInput } from '../domain/create-order-input.model';
import type { UpdateOrderInput } from '../domain/update-order-input.model';
import {
  OrdersGatewayError,
  type OrdersGatewayErrorCategory,
} from '../domain/orders-gateway.error';
import type { OrdersGateway } from '../domain/orders-gateway';

const DEFAULT_API_BASE_URL = 'http://localhost:3000';
const ORDERS_PATH = '/orders';

interface ErrorDescriptor {
  readonly category: OrdersGatewayErrorCategory;
  readonly message: string;
}

function resolveBaseUrl(): string {
  const configuredBaseUrl = import.meta.env?.VITE_API_BASE_URL;

  if (typeof configuredBaseUrl === 'string' && configuredBaseUrl.trim().length > 0) {
    return configuredBaseUrl.trim().replace(/\/+$/, '');
  }

  return DEFAULT_API_BASE_URL;
}

function extractServerMessage(body: unknown): string | undefined {
  if (typeof body === 'string') {
    const trimmedBody = body.trim();
    return trimmedBody.length > 0 ? trimmedBody : undefined;
  }

  if (typeof body !== 'object' || body === null) {
    return undefined;
  }

  const record = body as Record<string, unknown>;

  for (const key of ['message', 'error', 'detail'] as const) {
    const value = record[key];

    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }

    if (Array.isArray(value)) {
      const messages = value.filter(
        (entry): entry is string => typeof entry === 'string' && entry.trim().length > 0,
      );

      if (messages.length > 0) {
        return messages.join(' ');
      }
    }
  }

  return undefined;
}

function describeHttpStatus(status: number, body: unknown): ErrorDescriptor {
  const serverMessage = extractServerMessage(body);

  if (status === 400 || status === 422) {
    return {
      category: 'validation',
      message: serverMessage ?? 'Los datos de la orden no son válidos.',
    };
  }

  if (status === 404) {
    return {
      category: 'notFound',
      message: serverMessage ?? 'La orden solicitada no existe o ya fue eliminada.',
    };
  }

  if (status === 409) {
    return {
      category: 'conflict',
      message:
        serverMessage ??
        'La orden cambió en el servidor. Recarga los datos antes de guardar tus cambios.',
    };
  }

  if (status === 408 || status === 429) {
    return {
      category: 'network',
      message:
        serverMessage ?? 'El servicio tardó demasiado en responder. Intenta nuevamente.',
    };
  }

  if (status === 503) {
    return {
      category: 'storage',
      message:
        serverMessage ??
        'El servicio de órdenes no está disponible temporalmente. Intenta nuevamente.',
    };
  }

  if (status >= 500) {
    return {
      category: 'storage',
      message:
        serverMessage ?? 'El servidor no pudo completar la operación con la orden.',
    };
  }

  return {
    category: 'validation',
    message: serverMessage ?? 'La petición de la orden fue rechazada por el servidor.',
  };
}

function normalizeOrdersGatewayError(
  error: unknown,
  fallbackMessage: string,
): OrdersGatewayError {
  if (error instanceof OrdersGatewayError) {
    return error;
  }

  if (error instanceof HttpJsonError) {
    const descriptor = describeHttpStatus(error.status, error.body);

    return new OrdersGatewayError(descriptor.message, descriptor.category, {
      status: error.status,
      details: error.body,
      cause: error,
      code: `HTTP_${error.status}`,
    });
  }

  if (error instanceof HttpNetworkError) {
    return new OrdersGatewayError(
      'No fue posible comunicarse con el servidor de órdenes. Verifica tu conexión e intenta nuevamente.',
      'network',
      {
        cause: error,
        code: 'NETWORK_ERROR',
      },
    );
  }

  if (error instanceof Error && error.name === 'AbortError') {
    return new OrdersGatewayError(
      'La petición fue cancelada antes de completarse.',
      'network',
      {
        cause: error,
        code: 'REQUEST_ABORTED',
      },
    );
  }

  return OrdersGatewayError.fromUnknown(error, fallbackMessage);
}

function parseOrder(payload: unknown, operation: string): Order {
  if (!isOrder(payload)) {
    throw new OrdersGatewayError(
      `El servidor devolvió una orden inválida al ${operation}.`,
      'storage',
      {
        details: payload,
        code: 'INVALID_ORDER_PAYLOAD',
      },
    );
  }

  return payload;
}

function parseOrderList(payload: unknown): Order[] {
  if (!Array.isArray(payload)) {
    throw new OrdersGatewayError(
      'El servidor devolvió una colección de órdenes inválida.',
      'storage',
      {
        details: payload,
        code: 'INVALID_ORDER_LIST_PAYLOAD',
      },
    );
  }

  const orders: Order[] = [];

  for (const entry of payload as unknown[]) {
    if (!isOrder(entry)) {
      throw new OrdersGatewayError(
        'El servidor devolvió una colección con órdenes inválidas.',
        'storage',
        {
          details: payload,
          code: 'INVALID_ORDER_LIST_PAYLOAD',
        },
      );
    }

    orders.push(entry);
  }

  return orders;
}

export class HttpOrdersGateway implements OrdersGateway {
  private readonly httpClient: HttpJsonClient;
  private readonly baseUrl: string;

  constructor(
    httpClient: HttpJsonClient = new HttpJsonClient(),
    baseUrl: string = resolveBaseUrl(),
  ) {
    this.httpClient = httpClient;
    this.baseUrl = baseUrl.trim().replace(/\/+$/, '') || DEFAULT_API_BASE_URL;
  }

  async list(): Promise<Order[]> {
    try {
      const payload = await this.httpClient.request<unknown, never>(
        this.collectionUrl(),
        { method: 'GET' },
      );

      return parseOrderList(payload);
    } catch (error) {
      throw normalizeOrdersGatewayError(error, 'No fue posible cargar las órdenes.');
    }
  }

  async create(input: CreateOrderInput): Promise<Order> {
    try {
      const payload = await this.httpClient.request<unknown, CreateOrderInput>(
        this.collectionUrl(),
        {
          method: 'POST',
          body: input,
        },
      );

      return parseOrder(payload, 'crear la orden');
    } catch (error) {
      throw normalizeOrdersGatewayError(error, 'No fue posible crear la orden.');
    }
  }

  async update(id: string, input: UpdateOrderInput): Promise<Order> {
    try {
      const payload = await this.httpClient.request<unknown, UpdateOrderInput>(
        this.orderUrl(id),
        {
          method: 'PUT',
          body: input,
        },
      );

      return parseOrder(payload, 'actualizar la orden');
    } catch (error) {
      throw normalizeOrdersGatewayError(error, 'No fue posible actualizar la orden.');
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.httpClient.request<void, never>(this.orderUrl(id), {
        method: 'DELETE',
      });
    } catch (error) {
      throw normalizeOrdersGatewayError(error, 'No fue posible eliminar la orden.');
    }
  }

  async listOrders(): Promise<Order[]> {
    return this.list();
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    return this.create(input);
  }

  async updateOrder(id: string, input: UpdateOrderInput): Promise<Order> {
    return this.update(id, input);
  }

  async deleteOrder(id: string): Promise<void> {
    return this.remove(id);
  }

  private collectionUrl(): string {
    return this.buildUrl(ORDERS_PATH);
  }

  private orderUrl(id: string): string {
    return this.buildUrl(`${ORDERS_PATH}/${encodeURIComponent(id)}`);
  }

  private buildUrl(path: string): string {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${this.baseUrl}${normalizedPath}`;
  }
}

export function createHttpOrdersGateway(
  httpClient?: HttpJsonClient,
  baseUrl?: string,
): HttpOrdersGateway {
  return new HttpOrdersGateway(httpClient, baseUrl);
}