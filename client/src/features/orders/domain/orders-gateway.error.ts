import {
  HttpJsonError,
  HttpNetworkError,
  isAbortError,
} from '../../../shared/lib/http-json-client';

export type OrdersGatewayErrorCategory =
  | 'validation'
  | 'notFound'
  | 'conflict'
  | 'storage'
  | 'network';

export type OrderGatewayErrorCategory = OrdersGatewayErrorCategory;

export interface OrdersGatewayErrorOptions {
  readonly status?: number;
  readonly details?: unknown;
  readonly cause?: unknown;
  readonly code?: string;
}

export interface SerializedOrdersGatewayError {
  readonly name: string;
  readonly message: string;
  readonly category: OrdersGatewayErrorCategory;
  readonly status: number | null;
  readonly code: string | null;
  readonly details: unknown;
}

export const ORDERS_GATEWAY_ERROR_MESSAGES: Readonly<
  Record<OrdersGatewayErrorCategory, string>
> = {
  validation: 'Revisa los datos de la orden antes de continuar.',
  notFound: 'La orden solicitada no existe o ya fue eliminada.',
  conflict: 'La orden cambió mientras la editabas. Recarga los datos e inténtalo de nuevo.',
  storage: 'El servicio de almacenamiento no pudo completar la operación.',
  network: 'No fue posible comunicarse con el servidor. Verifica tu conexión.',
};

export function isOrdersGatewayErrorCategory(
  value: string,
): value is OrdersGatewayErrorCategory {
  return (
    value === 'validation' ||
    value === 'notFound' ||
    value === 'conflict' ||
    value === 'storage' ||
    value === 'network'
  );
}

export function categoryFromHttpStatus(status: number): OrdersGatewayErrorCategory {
  if (status === 404) {
    return 'notFound';
  }

  if (status === 409) {
    return 'conflict';
  }

  if (status === 408 || status === 429) {
    return 'network';
  }

  if (status >= 500) {
    return 'storage';
  }

  if (status >= 400) {
    return 'validation';
  }

  return 'network';
}

function resolveCategory(first: string, second: string): OrdersGatewayErrorCategory {
  if (isOrdersGatewayErrorCategory(first)) {
    return first;
  }

  if (isOrdersGatewayErrorCategory(second)) {
    return second;
  }

  return 'network';
}

function resolveMessage(first: string, second: string): string {
  return isOrdersGatewayErrorCategory(first) ? second : first;
}

function messageForCategory(category: OrdersGatewayErrorCategory): string {
  return ORDERS_GATEWAY_ERROR_MESSAGES[category];
}

export class OrdersGatewayError extends Error {
  readonly category: OrdersGatewayErrorCategory;
  readonly status?: number;
  readonly details?: unknown;
  readonly cause?: unknown;
  readonly code?: string;

  constructor(
    message: string,
    category: OrdersGatewayErrorCategory,
    options?: OrdersGatewayErrorOptions,
  );
  constructor(
    category: OrdersGatewayErrorCategory,
    message: string,
    options?: OrdersGatewayErrorOptions,
  );
  constructor(
    first: string,
    second: string,
    options: OrdersGatewayErrorOptions = {},
  ) {
    super(resolveMessage(first, second));
    this.name = 'OrdersGatewayError';
    this.category = resolveCategory(first, second);
    this.status = options.status;
    this.details = options.details;
    this.cause = options.cause;
    this.code = options.code;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  static fromHttpError(
    error: HttpJsonError,
    fallbackMessage?: string,
  ): OrdersGatewayError {
    const category = categoryFromHttpStatus(error.status);
    const categoryMessage = messageForCategory(category);
    const resolvedMessage =
      category === 'conflict' || category === 'notFound'
        ? categoryMessage
        : error.message.trim() || fallbackMessage || categoryMessage;

    return new OrdersGatewayError(resolvedMessage, category, {
      status: error.status,
      details: error.body,
      cause: error,
      code: `HTTP_${error.status}`,
    });
  }

  static fromHttp(
    error: HttpJsonError,
    fallbackMessage?: string,
  ): OrdersGatewayError {
    return OrdersGatewayError.fromHttpError(error, fallbackMessage);
  }

  static fromUnknown(
    error: unknown,
    fallbackMessage = 'No fue posible completar la operación con la orden.',
  ): OrdersGatewayError {
    if (error instanceof OrdersGatewayError) {
      return error;
    }

    if (error instanceof HttpJsonError) {
      return OrdersGatewayError.fromHttpError(error, fallbackMessage);
    }

    if (error instanceof HttpNetworkError) {
      return new OrdersGatewayError(
        ORDERS_GATEWAY_ERROR_MESSAGES.network,
        'network',
        {
          cause: error,
          code: 'NETWORK_UNAVAILABLE',
        },
      );
    }

    if (isAbortError(error)) {
      return new OrdersGatewayError(
        'La solicitud fue cancelada antes de completarse.',
        'network',
        {
          cause: error,
          code: 'REQUEST_ABORTED',
        },
      );
    }

    if (error instanceof Error) {
      return new OrdersGatewayError(
        error.message || fallbackMessage,
        'network',
        {
          cause: error,
          code: 'UNEXPECTED_ERROR',
        },
      );
    }

    return new OrdersGatewayError(fallbackMessage, 'network', {
      cause: error,
      code: 'UNKNOWN_ERROR',
    });
  }

  static from(
    error: unknown,
    fallbackMessage?: string,
  ): OrdersGatewayError {
    return OrdersGatewayError.fromUnknown(error, fallbackMessage);
  }

  get kind(): OrdersGatewayErrorCategory {
    return this.category;
  }

  get statusCode(): number | undefined {
    return this.status;
  }

  get isRetryable(): boolean {
    return (
      this.category === 'network' ||
      this.category === 'storage' ||
      this.status === 408 ||
      this.status === 429
    );
  }

  get userMessage(): string {
    return messageForCategory(this.category);
  }

  getUserMessage(): string {
    return this.userMessage;
  }

  toJSON(): SerializedOrdersGatewayError {
    return {
      name: this.name,
      message: this.message,
      category: this.category,
      status: this.status ?? null,
      code: this.code ?? null,
      details: this.details,
    };
  }
}

export function isOrdersGatewayError(error: unknown): error is OrdersGatewayError {
  return error instanceof OrdersGatewayError;
}

export function toOrdersGatewayError(
  error: unknown,
  fallbackMessage?: string,
): OrdersGatewayError {
  return OrdersGatewayError.fromUnknown(error, fallbackMessage);
}

export function getOrdersGatewayErrorMessage(error: unknown): string {
  if (error instanceof OrdersGatewayError) {
    return error.userMessage;
  }

  if (isAbortError(error)) {
    return 'La solicitud fue cancelada antes de completarse.';
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return ORDERS_GATEWAY_ERROR_MESSAGES.network;
}