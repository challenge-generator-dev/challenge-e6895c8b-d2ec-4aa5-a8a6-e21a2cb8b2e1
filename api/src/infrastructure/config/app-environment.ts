import { config as loadDotEnv } from 'dotenv';

export const APP_ENVIRONMENT = 'APP_ENVIRONMENT';
export const ORDERS_TABLE_NAME = 'ORDERS_TABLE_NAME';

export interface AppEnvironment {
  readonly port: number;
  readonly awsRegion: string;
  readonly ordersTableName: string;
  readonly dynamoDbEndpoint?: string;
}

const DEFAULT_PORT = 3000;
const DEFAULT_AWS_REGION = 'us-east-1';

export function loadAppEnvironment(environment: NodeJS.ProcessEnv = process.env): AppEnvironment {
  if (environment === process.env) {
    loadDotEnv();
  }

  const port = readPort(environment.PORT);
  const awsRegion = readOptionalValue(environment.AWS_REGION, 'AWS_REGION') ?? DEFAULT_AWS_REGION;
  const ordersTableName = readRequiredValue(environment.ORDERS_TABLE_NAME, 'ORDERS_TABLE_NAME');
  const rawEndpoint = readOptionalValue(environment.DYNAMODB_ENDPOINT, 'DYNAMODB_ENDPOINT');
  const dynamoDbEndpoint = rawEndpoint ? validateEndpoint(rawEndpoint) : undefined;

  return Object.freeze({
    port,
    awsRegion,
    ordersTableName,
    ...(dynamoDbEndpoint ? { dynamoDbEndpoint } : {}),
  });
}

function readRequiredValue(rawValue: string | undefined, variableName: string): string {
  if (typeof rawValue !== 'string' || rawValue.trim().length === 0) {
    throw new Error(`La variable de entorno ${variableName} es obligatoria y no puede estar vacia.`);
  }

  return rawValue.trim();
}

function readOptionalValue(rawValue: string | undefined, variableName: string): string | undefined {
  if (rawValue === undefined || rawValue.trim().length === 0) {
    return undefined;
  }

  const value = rawValue.trim();
  if (/\s/.test(value)) {
    throw new Error(`La variable de entorno ${variableName} contiene espacios no validos.`);
  }

  return value;
}

function readPort(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('La variable de entorno PORT debe ser un numero entero entre 1 y 65535.');
  }

  return port;
}

function validateEndpoint(rawValue: string): string {
  let endpoint: URL;

  try {
    endpoint = new URL(rawValue);
  } catch {
    throw new Error('DYNAMODB_ENDPOINT debe ser una URL absoluta valida, por ejemplo http://localhost:8000.');
  }

  if (endpoint.protocol !== 'http:' && endpoint.protocol !== 'https:') {
    throw new Error('DYNAMODB_ENDPOINT solo admite los protocolos http o https.');
  }

  if (endpoint.username.length > 0 || endpoint.password.length > 0) {
    throw new Error('DYNAMODB_ENDPOINT no debe incluir credenciales embebidas.');
  }

  return rawValue;
}