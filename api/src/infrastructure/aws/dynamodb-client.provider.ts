import type { Provider } from '@nestjs/common';
import { DynamoDBClient, type DynamoDBClientConfig } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { APP_ENVIRONMENT, loadAppEnvironment, type AppEnvironment } from '../config/app-environment';

export const DYNAMODB_DOCUMENT_CLIENT = 'DYNAMODB_DOCUMENT_CLIENT';

export function createDynamoDbDocumentClient(environment: AppEnvironment): DynamoDBDocumentClient {
  const clientConfiguration: DynamoDBClientConfig = {
    region: environment.awsRegion,
  };

  if (environment.dynamoDbEndpoint) {
    clientConfiguration.endpoint = environment.dynamoDbEndpoint;
  }

  // No se configuran credenciales explicitamente: el SDK resuelve la cadena por defecto
  // desde variables de entorno, configuracion compartida o el rol del entorno de ejecucion.
  const dynamoDbClient = new DynamoDBClient(clientConfiguration);

  return DynamoDBDocumentClient.from(dynamoDbClient, {
    marshallOptions: {
      removeUndefinedValues: true,
    },
  });
}

export const appEnvironmentProvider: Provider = {
  provide: APP_ENVIRONMENT,
  useFactory: (): AppEnvironment => loadAppEnvironment(),
};

export const dynamoDbDocumentClientProvider: Provider = {
  provide: DYNAMODB_DOCUMENT_CLIENT,
  useFactory: (environment: AppEnvironment): DynamoDBDocumentClient =>
    createDynamoDbDocumentClient(environment),
  inject: [APP_ENVIRONMENT],
};