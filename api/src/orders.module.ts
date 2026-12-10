import { Module, Provider } from '@nestjs/common';

import { CreateOrder } from './application/use-cases/create-order.use-case';
import { DeleteOrder } from './application/use-cases/delete-order.use-case';
import { ListOrders } from './application/use-cases/list-orders.use-case';
import { UpdateOrder } from './application/use-cases/update-order.use-case';
import { OrdersRepository } from './domain/ports/orders.repository';
import { dynamoDbDocumentClientProvider as dynamoDBDocumentClientProvider } from './infrastructure/aws/dynamodb-client.provider';
import { DynamoOrdersRepository } from './infrastructure/persistence/dynamodb/dynamo-orders.repository';
import { OrdersController } from './interfaces/http/orders.controller';
import { OrderPresenter } from './interfaces/http/presenters/order.presenter';

/**
 * Token de inyeccion del puerto de ordenes. Se declara en la capa de
 * composicion para que dominio y aplicacion dependan solo de la abstraccion,
 * sin acoplarse al mecanismo de inyeccion del framework.
 */
export const ORDERS_REPOSITORY = Symbol('ORDERS_REPOSITORY');

const ordersRepositoryProvider: Provider = {
  provide: ORDERS_REPOSITORY,
  useClass: DynamoOrdersRepository,
};

const createOrderProvider: Provider = {
  provide: CreateOrder,
  useFactory: (ordersRepository: OrdersRepository): CreateOrder => new CreateOrder(ordersRepository),
  inject: [ORDERS_REPOSITORY],
};

const listOrdersProvider: Provider = {
  provide: ListOrders,
  useFactory: (ordersRepository: OrdersRepository): ListOrders => new ListOrders(ordersRepository),
  inject: [ORDERS_REPOSITORY],
};

const updateOrderProvider: Provider = {
  provide: UpdateOrder,
  useFactory: (ordersRepository: OrdersRepository): UpdateOrder => new UpdateOrder(ordersRepository),
  inject: [ORDERS_REPOSITORY],
};

const deleteOrderProvider: Provider = {
  provide: DeleteOrder,
  useFactory: (ordersRepository: OrdersRepository): DeleteOrder => new DeleteOrder(ordersRepository),
  inject: [ORDERS_REPOSITORY],
};

@Module({
  controllers: [OrdersController],
  providers: [
    dynamoDBDocumentClientProvider,
    ordersRepositoryProvider,
    createOrderProvider,
    listOrdersProvider,
    updateOrderProvider,
    deleteOrderProvider,
    OrderPresenter,
    ListOrders,
  ],
  exports: [ORDERS_REPOSITORY],
})
export class OrdersModule {}