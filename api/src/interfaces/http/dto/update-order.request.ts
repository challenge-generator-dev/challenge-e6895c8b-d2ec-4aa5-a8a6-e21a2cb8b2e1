import { Transform, Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { OrderItemRequest } from './order-item.request';

/**
 * Contrato de entrada para la actualización parcial de una orden.
 *
 * Cada campo es opcional de forma independiente, pero si se envía debe cumplir
 * las mismas reglas que en la creación. La capa HTTP solo valida forma: las
 * decisiones sobre qué campos son modificables y cómo se combinan con la orden
 * existente pertenecen al caso de uso de actualización.
 */
export class UpdateOrderRequest {
  @IsOptional()
  @IsString({ message: 'customerName debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'customerName no puede estar vacío' })
  @MaxLength(120, { message: 'customerName no puede superar 120 caracteres' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  customerName?: string;

  @IsOptional()
  @IsArray({ message: 'items debe ser un arreglo de productos' })
  @ArrayNotEmpty({ message: 'items no puede ser un arreglo vacío cuando se envía' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemRequest)
  items?: OrderItemRequest[];

  @IsOptional()
  @IsString({ message: 'status debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'status no puede estar vacío' })
  @MaxLength(40, { message: 'status no puede superar 40 caracteres' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  status?: string;
}