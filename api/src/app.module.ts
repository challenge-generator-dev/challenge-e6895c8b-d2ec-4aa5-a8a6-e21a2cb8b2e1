import { Logger, Module, OnModuleInit } from '@nestjs/common';

import { OrdersModule } from './orders.module';

/**
 * Modulo raiz de la API de ordenes.
 *
 * La aplicacion sigue una arquitectura hexagonal por feature: el dominio y los
 * casos de uso no conocen NestJS, HTTP ni DynamoDB; el adaptador de entrada
 * REST vive en interfaces/http y el adaptador de salida en
 * infrastructure/persistence. Este modulo unicamente compone la feature de
 * ordenes, cuya configuracion de entorno (puerto, region AWS, tabla y endpoint
 * opcional) se resuelve en el arranque y en el proveedor del cliente DynamoDB.
 */
@Module({
  imports: [OrdersModule],
})
export class AppModule implements OnModuleInit {
  private readonly logger = new Logger(AppModule.name);

  onModuleInit(): void {
    this.logger.log('Feature de ordenes compuesta; rutas /orders disponibles para el cliente.');
  }
}