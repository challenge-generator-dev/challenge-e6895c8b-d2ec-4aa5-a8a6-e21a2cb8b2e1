# Entradas del modulo de la tabla de ordenes.
# Cada entorno invoca el modulo con estos valores para mantener estados y
# configuraciones independientes sin redefinir el recurso DynamoDB.

variable "table_name" {
  type        = string
  description = "Nombre fisico de la tabla DynamoDB de ordenes. Debe ser unico por cuenta y region, y se recomienda incluir el entorno en el nombre."

  validation {
    # DynamoDB exige entre 3 y 255 caracteres y solo permite letras, numeros,
    # guion bajo, guion medio y punto. La validacion evita un apply parcial
    # por un nombre que la API rechaza despues de crear otros recursos.
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name debe tener entre 3 y 255 caracteres y solo puede contener letras, numeros, '_', '-' o '.'."
  }
}

variable "environment" {
  type        = string
  description = "Nombre logico del entorno que consume la tabla (local, dev o prod). Se usa en etiquetas y validaciones, no para seleccionar endpoints."

  validation {
    condition     = contains(["local", "dev", "prod"], var.environment)
    error_message = "environment debe ser uno de: local, dev o prod."
  }
}

variable "tags" {
  type        = map(string)
  default     = {}
  description = "Mapa de etiquetas comunes del entorno. El modulo las fusiona con las etiquetas propias de la tabla de ordenes; las claves Name, Environment, ManagedBy y Purpose se calculan en el modulo."

  validation {
    # Las claves y valores vacios generan ruido en reportes de costos. Se
    # valida aqui para que el error aparezca en plan y no al aplicar tags.
    condition     = alltrue([for key, value in var.tags : length(trimspace(key)) > 0 && length(trimspace(value)) > 0])
    error_message = "Todas las etiquetas deben tener clave y valor no vacios."
  }
}