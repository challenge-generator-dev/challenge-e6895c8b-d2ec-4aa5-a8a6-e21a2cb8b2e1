import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { InvalidOrderError } from '../../../application/use-cases/create-order.use-case';

interface ErrorResponseBody {
  statusCode: number;
  error: string;
  message: string;
  path: string;
  timestamp: string;
}

interface ResolvedError {
  statusCode: number;
  error: string;
  message: string;
}

// Traduce errores de dominio y de infraestructura a respuestas HTTP estables.
// Los errores de almacenamiento se reconocen por nombre para no acoplar el filtro
// a rutas de archivos de dominio que cambian entre lotes.
// Los mensajes internos del AWS SDK nunca viajan al cliente: solo se registran en servidor.
@Catch()
export class OrderExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(OrderExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const response = http.getResponse<Response>();
    const request = http.getRequest<Request>();

    if (response.headersSent) {
      this.logger.warn('La respuesta ya fue enviada; se omite el filtro de errores.');
      return;
    }

    const resolved = this.resolve(exception);
    this.log(exception, resolved, request);

    const body: ErrorResponseBody = {
      statusCode: resolved.statusCode,
      error: resolved.error,
      message: resolved.message,
      path: request?.url ?? '',
      timestamp: new Date().toISOString(),
    };

    response.status(resolved.statusCode).json(body);
  }

  private resolve(exception: unknown): ResolvedError {
    if (exception instanceof HttpException) {
      return this.fromHttpException(exception);
    }
    const name = this.nameOf(exception);

    if (exception instanceof InvalidOrderError || name === 'InvalidOrderError') {
      return {
        statusCode: HttpStatus.BAD_REQUEST,
        error: 'Bad Request',
        message: this.safeMessage(exception, 'La orden enviada no es válida.'),
      };
    }
    if (name === 'OrderNotFoundError') {
      return {
        statusCode: HttpStatus.NOT_FOUND,
        error: 'Not Found',
        message: this.safeMessage(exception, 'La orden solicitada no existe.'),
      };
    }
    if (name === 'OrderConflictError' || name === 'ConflictError') {
      return {
        statusCode: HttpStatus.CONFLICT,
        error: 'Conflict',
        message: this.safeMessage(
          exception,
          'La operación entra en conflicto con el estado actual de la orden.',
        ),
      };
    }
    if (name === 'OrdersStorageError') {
      // Mensaje genérico: el detalle de DynamoDB queda solo en los logs del servidor.
      return {
        statusCode: HttpStatus.SERVICE_UNAVAILABLE,
        error: 'Service Unavailable',
        message:
          'El almacenamiento de órdenes no está disponible temporalmente. Intenta de nuevo más tarde.',
      };
    }
    return {
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      error: 'Internal Server Error',
      message: 'Ocurrió un error inesperado al procesar la orden.',
    };
  }

  private fromHttpException(exception: HttpException): ResolvedError {
    const statusCode = exception.getStatus();
    const payload = exception.getResponse();
    let message = exception.message;

    if (typeof payload === 'string' && payload.trim().length > 0) {
      message = payload;
    } else if (payload && typeof payload === 'object') {
      const raw = (payload as { message?: unknown }).message;
      if (Array.isArray(raw)) {
        message = raw.map((item) => String(item)).join('; ');
      } else if (typeof raw === 'string' && raw.trim().length > 0) {
        message = raw;
      }
    }

    return {
      statusCode,
      error: this.reasonFor(statusCode),
      message: message && message.trim().length > 0 ? message : 'Solicitud inválida.',
    };
  }

  private nameOf(exception: unknown): string {
    if (exception instanceof Error) {
      return exception.name;
    }
    if (exception && typeof exception === 'object' && 'name' in exception) {
      const value = (exception as { name?: unknown }).name;
      return typeof value === 'string' ? value : '';
    }
    return '';
  }

  private safeMessage(exception: unknown, fallback: string): string {
    if (exception instanceof Error && typeof exception.message === 'string') {
      return exception.message.trim().length > 0 ? exception.message : fallback;
    }
    return fallback;
  }

  private reasonFor(statusCode: number): string {
    switch (statusCode) {
      case HttpStatus.BAD_REQUEST:
        return 'Bad Request';
      case HttpStatus.NOT_FOUND:
        return 'Not Found';
      case HttpStatus.CONFLICT:
        return 'Conflict';
      case HttpStatus.UNPROCESSABLE_ENTITY:
        return 'Unprocessable Entity';
      case HttpStatus.SERVICE_UNAVAILABLE:
        return 'Service Unavailable';
      default:
        return statusCode >= 500 ? 'Internal Server Error' : 'Error';
    }
  }

  private log(exception: unknown, resolved: ResolvedError, request: Request): void {
    const method = request?.method ?? 'UNKNOWN';
    const path = request?.url ?? '';
    const summary = `${method} ${path} -> ${resolved.statusCode} ${resolved.error}`;

    if (resolved.statusCode >= 500) {
      const stack = exception instanceof Error ? exception.stack : undefined;
      const detail = exception instanceof Error ? exception.message : String(exception);
      this.logger.error(`${summary} | ${detail}`, stack);
      return;
    }
    this.logger.warn(`${summary} | ${resolved.message}`);
  }
}