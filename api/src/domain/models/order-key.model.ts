// Clave de identidad de una orden en el almacenamiento.
// El dominio solo conoce el identificador lógico; la forma de la clave física
// (partition key, sort key, etc.) es responsabilidad del adaptador de persistencia.

export interface OrderKey {
  id: string;
}

export function orderKeyOf(id: string): OrderKey {
  return { id };
}