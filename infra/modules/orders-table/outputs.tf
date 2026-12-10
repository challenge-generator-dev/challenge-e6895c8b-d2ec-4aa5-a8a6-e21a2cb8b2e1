# Salidas del modulo para conectar la tabla con el resto de la solucion.
# Los entornos local y dev reexportan estos valores y la API los consume
# como configuracion, sin conocer el nombre fisico del recurso.

output "table_name" {
  description = "Nombre de la tabla DynamoDB de ordenes. La aplicacion lo usa como destino de las operaciones CRUD y como variable de entorno de configuracion."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN completo de la tabla. La politica IAM de minimo privilegio debe reemplazar su marcador de posicion por este valor para acotar los permisos de la API a esta tabla."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador del recurso en Terraform, equivalente al nombre de la tabla. Sirve para componer referencias, dependencias y comandos de verificacion posteriores al apply."
  value       = aws_dynamodb_table.orders.id
}