# Variables del entorno local. Los valores por defecto permiten ejecutar
# terraform init, plan y apply sin archivos tfvars adicionales cuando el
# emulador de DynamoDB escucha en el puerto estandar 8000.

variable "aws_region" {
  type        = string
  description = "Region AWS utilizada para firmar las peticiones contra DynamoDB local. No implica que se contacte a AWS: el endpoint de DynamoDB se reemplaza por el emulador."
  default     = "us-east-1"

  validation {
    condition     = can(regex("^[a-z]{2}(-gov)?-[a-z]+-[0-9]$", var.aws_region))
    error_message = "aws_region debe tener el formato de una region AWS valida, por ejemplo us-east-1."
  }
}

variable "dynamodb_endpoint" {
  type        = string
  description = "Endpoint exclusivo del emulador local de DynamoDB. El valor se restringe para impedir que un apply del entorno local termine modificando tablas remotas."
  default     = "http://localhost:8000"

  validation {
    condition     = var.dynamodb_endpoint == "http://localhost:8000"
    error_message = "El entorno local solo permite dynamodb_endpoint = \"http://localhost:8000\"."
  }
}

variable "table_name" {
  type        = string
  description = "Nombre de la tabla de ordenes en el emulador. Incluye el sufijo local para que la configuracion de la API y los datos de pruebas no se confundan con los de otros entornos."
  default     = "orders-local"

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name debe tener entre 3 y 255 caracteres y solo puede contener letras, numeros, '_', '-' o '.'."
  }
}

variable "tags" {
  type        = map(string)
  description = "Etiquetas base del entorno local. Aunque DynamoDB local no las usa para facturacion, se conservan para ejercitar el mismo contrato de etiquetado que consumiran los entornos desplegados en AWS."

  default = {
    Project     = "orders-crud"
    Environment = "local"
    ManagedBy   = "terraform"
    Purpose     = "local-development"
  }

  validation {
    condition     = alltrue([for key, value in var.tags : length(trimspace(key)) > 0 && length(trimspace(value)) > 0])
    error_message = "Todas las etiquetas deben tener una clave y un valor no vacios."
  }
}