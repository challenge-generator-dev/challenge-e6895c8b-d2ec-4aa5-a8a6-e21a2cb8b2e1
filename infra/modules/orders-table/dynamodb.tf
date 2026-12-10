# Tabla DynamoDB que respalda el CRUD de ordenes desde la interfaz.
# El modulo concentra aqui la definicion fisica de la tabla para que los
# entornos local y dev la reutilicen sin duplicar atributos ni politicas.

resource "aws_dynamodb_table" "orders" {
  name         = var.table_name
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  # Con pago por peticion no se aprovisionan RCU/WCU: DynamoDB escala la
  # capacidad bajo demanda y solo se factura lo consumido. Es adecuado para
  # el patron de ordenes, donde la carga es variable e impredecible.

  # Solo se declara la clave de particion porque los demas atributos de la
  # orden (cliente, estado, total, fechas) son dinamicos y no forman parte
  # del esquema de la tabla. La interfaz envia "id" como identificador unico.
  attribute {
    name = "id"
    type = "S"
  }

  # Cifrado en reposo administrado por AWS. Al no indicar una KMS key propia,
  # se usa la clave administrada por el servicio para DynamoDB, suficiente
  # para proteger los datos sin gestionar rotacion de llaves en este reto.
  server_side_encryption {
    enabled = true
  }

  # La recuperacion point-in-time permite restaurar la tabla a cualquier
  # segundo de los ultimos 35 dias. Es la red de seguridad frente a borrados
  # o actualizaciones masivas accidentales hechas desde la interfaz.
  point_in_time_recovery {
    enabled = true
  }

  # Las etiquetas comunes del entorno se combinan con las de identidad del
  # recurso. El merge centraliza aqui nombre, entorno y responsable para que
  # la tabla sea localizable en Cost Explorer y en inventarios de gobierno.
  tags = merge(
    var.tags,
    {
      Name        = var.table_name
      Environment = var.environment
      ManagedBy   = "Terraform"
      Purpose     = "orders-crud"
    }
  )
}