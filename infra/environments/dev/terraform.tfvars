###############################################################################
# terraform.tfvars - Entorno de desarrollo (dev)
#
# Valores de las variables para el ambiente dev.
# Uso desde environments/dev:
#   terraform init
#   terraform plan  -var-file="terraform.tfvars"
#   terraform apply -var-file="terraform.tfvars"
###############################################################################

# -----------------------------------------------------------------------------
# Configuracion general
# -----------------------------------------------------------------------------
project_name = "orders-service"
environment  = "dev"
aws_region   = "us-east-1"

# -----------------------------------------------------------------------------
# DynamoDB - tabla de ordenes
# En dev se usa facturacion bajo demanda para evitar capacidad provisionada
# ociosa; las capacidades solo aplican si billing_mode = "PROVISIONED".
# -----------------------------------------------------------------------------
table_name     = "orders-dev"
billing_mode   = "PAY_PER_REQUEST"
read_capacity  = 5
write_capacity = 5

# Protecciones basicas de datos habilitadas tambien en desarrollo.
enable_point_in_time_recovery = true
enable_encryption             = true

# -----------------------------------------------------------------------------
# Etiquetas comunes aplicadas a todos los recursos del ambiente
# -----------------------------------------------------------------------------
tags = {
  Project     = "orders-service"
  Environment = "dev"
  ManagedBy   = "Terraform"
  Owner       = "platform-team"
}