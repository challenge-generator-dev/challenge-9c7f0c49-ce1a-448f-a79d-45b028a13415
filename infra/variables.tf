# Entradas compartidas por la composicion raiz de la infraestructura de ordenes.
variable "project_name" {
  description = "Nombre corto del proyecto; se usa para construir nombres y etiquetas comunes."
  type        = string
  default     = "orders"

  validation {
    condition     = length(trimspace(var.project_name)) > 0
    error_message = "project_name no puede estar vacio."
  }
}

variable "environment" {
  description = "Ambiente de despliegue, por ejemplo dev, staging o prod."
  type        = string
  default     = "dev"

  validation {
    condition     = length(trimspace(var.environment)) > 0
    error_message = "environment no puede estar vacio."
  }
}

variable "aws_region" {
  description = "Region AWS de referencia para los recursos y sus etiquetas."
  type        = string
  default     = "us-east-1"
}

variable "orders_table_name" {
  description = "Nombre logico de la tabla de ordenes; si es nulo, el modulo construye uno con proyecto y ambiente."
  type        = string
  default     = null
}

variable "table_name" {
  description = "Nombre fisico exacto de la tabla; tiene prioridad sobre orders_table_name cuando se informa."
  type        = string
  default     = null
}

variable "dynamodb_table_name" {
  description = "Nombre alternativo de la tabla para composiciones que usan la convencion DynamoDB."
  type        = string
  default     = null
}

variable "orders_gsi_name" {
  description = "Nombre del indice que permite consultar ordenes por tipo de entidad y fecha de creacion."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "gsi_name" {
  description = "Nombre alternativo del indice global secundario."
  type        = string
  default     = null
}

variable "orders_api_role_name" {
  description = "Nombre del rol de ejecucion de la API de ordenes; si es nulo se genera uno por ambiente."
  type        = string
  default     = null
}

variable "iam_role_name" {
  description = "Nombre alternativo del rol IAM de la API."
  type        = string
  default     = null
}

variable "role_name" {
  description = "Nombre corto del rol IAM, util para composiciones de un solo componente."
  type        = string
  default     = null
}

variable "orders_api_policy_name" {
  description = "Nombre de la politica administrada que concede acceso minimo a DynamoDB."
  type        = string
  default     = null
}

variable "iam_policy_name" {
  description = "Nombre alternativo de la politica IAM."
  type        = string
  default     = null
}

variable "policy_name" {
  description = "Nombre corto de la politica IAM."
  type        = string
  default     = null
}

variable "trusted_service_principals" {
  description = "Servicios AWS autorizados para asumir el rol de la API; para ECS se debe usar ecs-tasks.amazonaws.com."
  type        = list(string)
  default     = ["lambda.amazonaws.com"]
}

variable "billing_mode" {
  description = "Modo de facturacion de DynamoDB; el reto usa capacidad bajo demanda para evitar aprovisionamiento manual."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = var.billing_mode == "PAY_PER_REQUEST"
    error_message = "Este componente utiliza exclusivamente PAY_PER_REQUEST."
  }
}

variable "point_in_time_recovery_enabled" {
  description = "Habilita la recuperacion a un punto en el tiempo de la tabla de ordenes."
  type        = bool
  default     = true
}

variable "server_side_encryption_enabled" {
  description = "Habilita el cifrado del lado del servidor para los datos almacenados."
  type        = bool
  default     = true
}

variable "deletion_protection_enabled" {
  description = "Protege la tabla contra eliminaciones accidentales; puede desactivarse en ambientes efimeros."
  type        = bool
  default     = false
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con las etiquetas obligatorias de gobierno."
  type        = map(string)
  default     = {}
}