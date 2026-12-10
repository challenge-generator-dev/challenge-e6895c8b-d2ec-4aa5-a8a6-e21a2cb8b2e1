import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  NotFoundException,
  Optional,
  Param,
  Post,
  Put,
  ServiceUnavailableException,
} from '@nestjs/common';
import { CreateOrder } from '../../application/use-cases/create-order.use-case';
import { DeleteOrder } from '../../application/use-cases/delete-order.use-case';
import { ListOrders } from '../../application/use-cases/list-orders.use-case';
import { UpdateOrder } from '../../application/use-cases/update-order.use-case';
import { CreateOrderRequest } from './dto/create-order.request';
import { OrderResponse } from './dto/order.response';
import { UpdateOrderRequest } from './dto/update-order.request';
import { OrderPresenter } from './presenters/order.presenter';

// Adaptador de entrada HTTP: traduce peticiones a casos de uso y respuestas a DTO.
// No contiene reglas de negocio ni lógica de persistencia.
@Controller('orders')
export class OrdersController {
  private readonly presenter: OrderPresenter;

  constructor(
    private readonly orderCreation: CreateOrder,
    private readonly orderListing: ListOrders,
    private readonly orderModification: UpdateOrder,
    private readonly orderRemoval: DeleteOrder,
    @Optional() presenter?: OrderPresenter,
  ) {
    this.presenter = presenter ?? new OrderPresenter();
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll(): Promise<OrderResponse[]> {
    const orders = await this.run(() => this.orderListing.execute());
    return this.presenter.toResponseList(orders);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async submit(@Body() body: CreateOrderRequest): Promise<OrderResponse> {
    const order = await this.run(() => this.orderCreation.execute(body));
    return this.presenter.toResponse(order);
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async replace(
    @Param('id') id: string,
    @Body() body: UpdateOrderRequest,
  ): Promise<OrderResponse> {
    const order = await this.run(() => this.orderModification.execute(id, body));
    return this.presenter.toResponse(order);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    await this.run(() => this.orderRemoval.execute(id));
  }

  private async run<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  private toHttpException(error: unknown): HttpException {
    if (error instanceof HttpException) {
      return error;
    }

    const raw = (
      typeof error === 'object' && error !== null ? error : {}
    ) as Record<string, unknown>;
    const name = typeof raw.name === 'string' ? raw.name.toLowerCase() : '';
    const code = typeof raw.code === 'string' ? raw.code.toLowerCase() : '';
    const message = (
      typeof raw.message === 'string'
        ? raw.message
        : typeof error === 'string'
          ? error
          : ''
    ).toLowerCase();
    const status =
      typeof raw.statusCode === 'number'
        ? raw.statusCode
        : typeof raw.status === 'number'
          ? raw.status
          : undefined;
    const fingerprint = `${name} ${code} ${message}`;

    // Los fallos de infraestructura se ocultan detrás de un 503 uniforme.
    if (
      name.includes('storage') ||
      name.includes('dynamo') ||
      name.includes('throttl') ||
      name.includes('provisioned') ||
      name.includes('timeout') ||
      name.includes('unavailable')
    ) {
      return new ServiceUnavailableException('Orders storage is unavailable');
    }

    if (
      name.includes('notfound') ||
      status === 404 ||
      /not found|does not exist|no encontrad/.test(fingerprint)
    ) {
      return new NotFoundException('Order not found');
    }

    if (
      name.includes('conflict') ||
      name.includes('conditionalcheck') ||
      status === 409 ||
      /conflict|already ?exists|duplicate|ya existe|conflicto/.test(fingerprint)
    ) {
      return new ConflictException('The order conflicts with the current state');
    }

    if (
      name.includes('validation') ||
      name.includes('invalid') ||
      name.includes('badrequest') ||
      status === 400 ||
      /validation|invalid|required|bad request|\bmust\b|obligatori|inválid/.test(
        fingerprint,
      )
    ) {
      return new BadRequestException('The order request is invalid');
    }

    return new ServiceUnavailableException('Orders storage is unavailable');
  }
}