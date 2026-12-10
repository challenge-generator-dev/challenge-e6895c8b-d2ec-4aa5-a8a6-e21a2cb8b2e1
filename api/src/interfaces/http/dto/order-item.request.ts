import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

/**
 * DTO de entrada que representa una linea de orden dentro de una peticion HTTP.
 * Se valida de forma anidada junto con la orden y mantiene el contrato REST
 * separado de los modelos internos del dominio.
 */
export class OrderItemRequest {
  @IsString({ message: 'productName debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'productName es obligatorio' })
  @MinLength(2, { message: 'productName debe tener al menos 2 caracteres' })
  @MaxLength(120, { message: 'productName no puede exceder 120 caracteres' })
  productName!: string;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 0 },
    { message: 'quantity debe ser un numero entero' },
  )
  @IsPositive({ message: 'quantity debe ser mayor que cero' })
  quantity!: number;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'unitPrice debe ser un numero con maximo 2 decimales' },
  )
  @IsPositive({ message: 'unitPrice debe ser mayor que cero' })
  unitPrice!: number;
}