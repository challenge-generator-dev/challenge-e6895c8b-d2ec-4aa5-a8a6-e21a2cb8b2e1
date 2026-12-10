# Salidas del entorno local. La aplicacion no necesita conocer el recurso
# aws_dynamodb_table.orders directamente: consume el nombre publicado por el
# modulo y lo recibe mediante la variable de entorno ORDERS_TABLE_NAME.

output "orders_table_name" {
  description = "Nombre fisico de la tabla de ordenes creada en DynamoDB local. Es la salida principal para configurar ORDERS_TABLE_NAME en la API o en el frontend mediante su capa de acceso correspondiente."
  value       = module.orders_table.table_name
}

output "orders_table_arn" {
  description = "ARN de la tabla local calculado por el proveedor. Permite verificar el resultado del modulo y mantiene la misma superficie de salida que los entornos desplegados en AWS."
  value       = module.orders_table.table_arn
}

output "orders_table_id" {
  description = "Identificador Terraform de la tabla. Resulta util para comprobaciones posteriores al apply y para diagnosticar si el estado local apunta al recurso esperado."
  value       = module.orders_table.table_id
}

# Despues de aplicar se puede obtener el nombre sin comillas con:
#
#   terraform output -raw orders_table_name
#
# Ese valor debe copiarse a ORDERS_TABLE_NAME antes de ejecutar la solucion.
# Si cambia var.table_name, Terraform actualiza esta salida en el siguiente
# apply y la configuracion debe volver a sincronizarse.