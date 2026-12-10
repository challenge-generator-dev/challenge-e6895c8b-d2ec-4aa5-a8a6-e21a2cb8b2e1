import 'reflect-metadata';

import 'dotenv/config';

import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { loadAppEnvironment as readAppEnvironment } from './infrastructure/config/app-environment';
import { OrderExceptionFilter } from './interfaces/http/filters/order-exception.filter';

const DEFAULT_CORS_ORIGINS = ['http://localhost:5173'];

function resolveCorsOrigins(rawValue: string | undefined): string[] {
  if (rawValue === undefined || rawValue.trim().length === 0) {
    return DEFAULT_CORS_ORIGINS;
  }

  const origins = rawValue
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return origins.length > 0 ? origins : DEFAULT_CORS_ORIGINS;
}

async function bootstrap(): Promise<void> {
  const environment = readAppEnvironment(process.env);
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new OrderExceptionFilter());
  app.enableCors({
    origin: resolveCorsOrigins(process.env.CORS_ORIGINS),
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
  });
  app.enableShutdownHooks();

  await app.listen(environment.port);
  logger.log(
    `API de ordenes escuchando en http://localhost:${environment.port} (tabla ${environment.ordersTableName}, region ${environment.awsRegion})`,
  );
}

void bootstrap().catch((error: unknown) => {
  const logger = new Logger('Bootstrap');
  const detail = error instanceof Error ? (error.stack ?? error.message) : String(error);
  logger.error(`No fue posible iniciar la API de ordenes: ${detail}`);
  process.exitCode = 1;
});