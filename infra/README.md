# Infraestructura de la tabla de órdenes

Este repositorio contiene un módulo de Terraform para aprovisionar la persistencia del dominio de órdenes y las configuraciones de entorno que lo consumen.

## Recursos definidos

El módulo `modules/orders-table` define:

- Una tabla de Amazon DynamoDB mediante el recurso `aws_dynamodb_table`. Sus claves, atributos, índices y demás argumentos se encuentran en `dynamodb.tf`.
- Variables de entrada en `variables.tf` para parametrizar la tabla.
- Valores de salida en `outputs.tf` para exponer los identificadores y atributos que necesiten otros módulos.
- `iam-policy.example.json` como referencia de permisos. Este archivo es únicamente un ejemplo: no crea una política IAM ni la asocia automáticamente a ningún rol o usuario.

Los archivos `versions.tf` y `providers.tf` contienen los requisitos de Terraform y la configuración del proveedor AWS.

## Estructura

```text
.
├── environments/
│   ├── dev/
│   │   ├── terraform.tfvars
│   │   └── variables.tf
│   └── local/
│       ├── main.tf
│       ├── outputs.tf
│       └── variables.tf
├── modules/
│   └── orders-table/
│       ├── dynamodb.tf
│       ├── iam-policy.example.json
│       ├── outputs.tf
│       └── variables.tf
├── providers.tf
└── versions.tf
```

- `environments/local` contiene una configuración raíz para trabajar localmente.
- `environments/dev` contiene las variables y los valores usados por el entorno de desarrollo.
- `modules/orders-table` es el módulo reutilizable; no debe ejecutarse como una configuración raíz independiente.

## Requisitos

- Terraform 1.10 o superior.
- Acceso a Internet durante `terraform init` para descargar el proveedor y resolver módulos.
- Credenciales y región de AWS configuradas si se ejecuta `plan` o `apply` contra AWS. No se deben guardar credenciales en archivos `.tf`, `.tfvars` ni en el README.

## Validación local

Ejecutar desde la raíz del repositorio:

```bash
# Comprobar el formato de todos los archivos Terraform
terraform fmt -check -recursive

# Inicializar la configuración local
terraform -chdir=environments/local init

# Validar sintaxis, referencias y tipos sin crear recursos
terraform -chdir=environments/local validate
```

Para revisar los cambios que produciría la configuración local:

```bash
terraform -chdir=environments/local plan
```

Si existen variables obligatorias sin valor predeterminado, Terraform las solicitará durante el plan o deberá recibirlas mediante `-var` o `-var-file`. Un plan contra AWS puede requerir credenciales aunque no llegue a crear recursos.

## Archivos que no se versionan

El archivo `.gitignore` del repositorio debe excluir, como mínimo:

```gitignore
.terraform/
*.tfstate
*.tfstate.*
crash.log
*.tfvars.secret
```

Los archivos de estado y los directorios `.terraform/` son artefactos locales de Terraform y no forman parte del código fuente.