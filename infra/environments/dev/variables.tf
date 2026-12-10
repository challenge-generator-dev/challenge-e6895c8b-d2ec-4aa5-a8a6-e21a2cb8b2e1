# Entradas del entorno dev. La tabla se define una sola vez en
# modules/orders-table; este archivo solo fija los valores propios del
# despliegue de desarrollo y evita mezclar su estado con local o prod.

variable "region" {
  type        = string
  description = "Region de AWS para el entorno dev. Se usan endpoints regionales normales de AWS; no se configura LocalStack ni un endpoint local."
  default     = "us-east-1"
  nullable    = false

  validation {
    condition     = can(regex("^[a-z]{2}(-[a-z]+)+-[0-9]$", var.region))
    error_message = "region debe tener un formato valido de AWS, por ejemplo us-east-1, us-west-2 o eu-west-1."
  }
}

variable "table_name" {
  type        = string
  description = "Nombre fisico de la tabla DynamoDB de ordenes en dev. El sufijo permite distinguirla de tablas equivalentes de otros entornos dentro de la misma cuenta y region."
  default     = "orders-dev"
  nullable    = false

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name debe tener entre 3 y 255 caracteres y solo puede contener letras, numeros, '_', '-' o '.'."
  }
}

variable "environment" {
  type        = string
  description = "Identificador logico que el modulo incorpora a las etiquetas de la tabla. Se restringe a dev para que este directorio no pueda desplegar recursos identificados como local o prod."
  default     = "dev"
  nullable    = false

  validation {
    condition     = var.environment == "dev"
    error_message = "El entorno dev debe usar exactamente el valor 'dev'."
  }
}

variable "tags" {
  type        = map(string)
  description = "Etiquetas comunes para los recursos de desarrollo. Se combinan con las etiquetas calculadas por el modulo, como Name, Environment, ManagedBy y Purpose, para facilitar inventario y analisis de costos."
  default = {
    Project            = "orders-crud"
    Owner              = "platform-engineering"
    CostCenter         = "engineering"
    DataClassification = "internal"
  }
  nullable = false

  validation {
    condition     = length(var.tags) > 0 && alltrue([for key, value in var.tags : length(trimspace(key)) > 0 && length(trimspace(value)) > 0])
    error_message = "tags debe contener al menos una etiqueta y todas sus claves y valores deben ser cadenas no vacias."
  }
}