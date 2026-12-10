# Entorno local de la solucion de ordenes.
# Este directorio es una raiz Terraform independiente: mantiene su propio
# estado y configura un proveedor AWS que dirige unicamente DynamoDB al
# emulador expuesto en http://localhost:8000.

locals {
  environment = "local"

  common_tags = merge(
    var.tags,
    {
      Environment = local.environment
      ManagedBy   = "terraform"
    }
  )
}

# Se usa un alias para no interferir con la configuracion AWS por defecto
# que pueda aportar el scaffold. El modulo recibe explicitamente este
# proveedor, por lo que la tabla jamas se crea en una cuenta AWS real.
#
# Las credenciales se resuelven fuera del codigo mediante la cadena estandar
# del AWS Provider (variables de entorno, perfil compartido o rol). Para el
# emulador local pueden utilizarse credenciales ficticias exportadas en la
# shell; no se escriben secretos en ningun archivo Terraform.
provider "aws" {
  alias  = "local"
  region = var.aws_region

  skip_credentials_validation = true
  skip_metadata_api_check     = true
  skip_requesting_account_id  = true

  endpoints {
    dynamodb = var.dynamodb_endpoint
  }

  default_tags {
    tags = local.common_tags
  }
}

# La definicion fisica de aws_dynamodb_table.orders permanece encapsulada en
# el modulo reutilizable. Aqui solo se suministran los valores del entorno,
# evitando duplicar atributos, politicas de recuperacion o configuracion de
# cifrado entre local, dev y otros entornos futuros.
module "orders_table" {
  source = "../../modules/orders-table"

  providers = {
    aws = aws.local
  }

  table_name  = var.table_name
  environment = local.environment
  tags        = local.common_tags
}