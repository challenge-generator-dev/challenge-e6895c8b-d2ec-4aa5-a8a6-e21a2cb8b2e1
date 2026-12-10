import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { OrderItemRequest } from './order-item.request';

/**
 * DTO de entrada para crear una orden desde la interfaz HTTP.
 * El total, el identificador, el estado y las fechas no viajan en la peticion:
 * los calcula el caso de uso para evitar que el cliente altere invariantes.
 */
export class CreateOrderRequest {
  @IsString({ message: 'customerName debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'customerName es obligatorio' })
  @MinLength(3, { message: 'customerName debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'customerName no puede exceder 100 caracteres' })
  customerName!: string;

  @IsArray({ message: 'items debe ser un arreglo de lineas de orden' })
  @ArrayNotEmpty({ message: 'items debe contener al menos una linea de orden' })
  @ValidateNested({
    each: true,
    message: 'cada linea de orden debe tener datos validos',
  })
  @Type(() => OrderItemRequest)
  items!: OrderItemRequest[];
}