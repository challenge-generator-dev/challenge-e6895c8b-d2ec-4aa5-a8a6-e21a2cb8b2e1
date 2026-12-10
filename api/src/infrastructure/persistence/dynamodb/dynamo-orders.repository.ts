// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, Optional } from '@nestjs/common';
import {
  ConditionalCheckFailedException,
  ProvisionedThroughputExceededException,
  RequestLimitExceeded,
  ThrottlingException,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import {
  OrderConflictError,
  OrdersStorageError,
} from '../../../domain/errors/orders-storage.error';
import type {
  Order,
  OrderItem,
  OrderKey,
  OrdersRepository,
} from '../../../domain/models/order.model';
import { DYNAMODB_DOCUMENT_CLIENT } from '../../aws/dynamodb-client.provider';
import { loadAppEnvironment } from '../../config/app-environment';

const RETRYABLE_ERROR_NAMES = new Set([
  'ProvisionedThroughputExceededException',
  'ThrottlingException',
  'Throttling',
  'TooManyRequestsException',
  'RequestLimitExceeded',
  'RequestTimeout',
  'RequestTimeoutException',
  'TimeoutError',
  'RequestAbortedException',
  'InternalServerError',
  'InternalServerErrorException',
  'ServiceUnavailable',
  'ServiceUnavailableException',
  'SlowDown',
  'EC2ThrottledException',
]);

const RETRYABLE_ERROR_CODES = new Set([
  'ETIMEDOUT',
  'ECONNRESET',
  'ECONNREFUSED',
  'EPIPE',
  'EAI_AGAIN',
  'ENETUNREACH',
  'ENETDOWN',
  'TimeoutError',
  'NetworkingError',
]);

@Injectable()
export class DynamoOrdersRepository implements OrdersRepository {
  private readonly tableName: string;

  constructor(
    @Inject(DYNAMODB_DOCUMENT_CLIENT)
    private readonly client: DynamoDBDocumentClient,
    @Optional() tableName?: string,
  ) {
    this.tableName = resolveTableName(tableName);
  }

  async create(order: Order): Promise<any> {
    throw new Error('TODO(reto): create');
  }

  async findById(key: OrderKey): Promise<any> {
    throw new Error('TODO(reto): findById');
  }

  async list(): Promise<any> {
    throw new Error('TODO(reto): list');
  }

  async update(order: Order): Promise<any> {
    throw new Error('TODO(reto): update');
  }

  async delete(key: OrderKey): Promise<any> {
    throw new Error('TODO(reto): delete');
  }

  private toKey(key: OrderKey): { id: string } {
    const candidate = key as unknown as { id?: unknown; orderId?: unknown };
    const rawId =
      typeof candidate?.id === 'string'
        ? candidate.id
        : typeof candidate?.orderId === 'string'
          ? candidate.orderId
          : undefined;
    if (!rawId) {
      throw createStorageError('La clave de la orden no es válida.', false);
    }
    return { id: rawId };
  }

  private toItem(order: Order): Record<string, unknown> {
    throw new Error('TODO(reto): toItem');
  }

  private toItemAttribute(item: OrderItem): Record<string, unknown> {
    throw new Error('TODO(reto): toItemAttribute');
  }

  private toOrder(item: Record<string, unknown>): Order {
    throw new Error('TODO(reto): toOrder');
  }

  private toOrderItem(raw: unknown): OrderItem {
    throw new Error('TODO(reto): toOrderItem');
  }

  private translateError(
    error: unknown,
    storageMessage: string,
    conflictMessage: string,
  ): Error {
    throw new Error('TODO(reto): translateError');
  }
}

function resolveTableName(explicit?: string): string {
  if (typeof explicit === 'string' && explicit.trim().length > 0) {
    return explicit.trim();
  }
  const fromProcess =
    process.env.ORDERS_TABLE_NAME ?? process.env.DYNAMODB_TABLE_NAME;
  if (fromProcess && fromProcess.trim().length > 0) {
    return fromProcess.trim();
  }
  try {
    const load = loadAppEnvironment as unknown as () => unknown;
    const environment = load() as Record<string, unknown> | undefined;
    const dynamoConfig = environment?.dynamodb as
      | Record<string, unknown>
      | undefined;
    const awsConfig = environment?.aws as Record<string, unknown> | undefined;
    const candidates: unknown[] = [
      environment?.ordersTableName,
      environment?.tableName,
      environment?.dynamodbTableName,
      environment?.ordersTable,
      dynamoConfig?.ordersTableName,
      dynamoConfig?.tableName,
      awsConfig?.ordersTableName,
    ];
    for (const candidate of candidates) {
      if (typeof candidate === 'string' && candidate.trim().length > 0) {
        return candidate.trim();
      }
    }
  } catch {
    // Sin configuración cargada se usa el nombre por defecto del entorno local.
  }
  return 'orders';
}

function asString(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value === null || value === undefined) return '';
  return String(value);
}

function asNumber(value: unknown): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function errorName(error: unknown): string {
  if (error instanceof Error) {
    return error.name || error.constructor.name;
  }
  const name = (error as { name?: unknown } | null)?.name;
  return typeof name === 'string' ? name : '';
}

function errorCode(error: unknown): string | undefined {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === 'string' ? code : undefined;
}

function httpStatus(error: unknown): number | undefined {
  const status = (
    error as { $metadata?: { httpStatusCode?: unknown } } | null
  )?.$metadata?.httpStatusCode;
  return typeof status === 'number' ? status : undefined;
}

function isConditionalCheckFailure(error: unknown): boolean {
  if (error instanceof ConditionalCheckFailedException) return true;
  return (
    errorName(error) === 'ConditionalCheckFailedException' ||
    errorCode(error) === 'ConditionalCheckFailed'
  );
}

function isRetryable(error: unknown): boolean {
  if (
    error instanceof ProvisionedThroughputExceededException ||
    error instanceof ThrottlingException ||
    error instanceof RequestLimitExceeded
  ) {
    return true;
  }
  if (RETRYABLE_ERROR_NAMES.has(errorName(error))) return true;
  const code = errorCode(error);
  if (code && RETRYABLE_ERROR_CODES.has(code)) return true;
  const status = httpStatus(error);
  return status === 429 || (status !== undefined && status >= 500);
}

function createConflictError(message: string): OrderConflictError {
  const ConflictError = OrderConflictError as unknown as new (
    message: string,
  ) => OrderConflictError;
  return new ConflictError(message);
}

function createStorageError(
  message: string,
  retryable: boolean,
): OrdersStorageError {
  const StorageError = OrdersStorageError as unknown as new (
    message: string,
    retryable?: boolean,
  ) => OrdersStorageError;
  let error: OrdersStorageError;
  try {
    error = new StorageError(message, retryable);
  } catch {
    error = new StorageError(message);
  }
  try {
    Object.defineProperty(error, 'retryable', {
      value: retryable,
      enumerable: true,
      configurable: true,
      writable: false,
    });
  } catch {
    // La clase ya expone la propiedad como de solo lectura no configurable.
  }
  return error;
}