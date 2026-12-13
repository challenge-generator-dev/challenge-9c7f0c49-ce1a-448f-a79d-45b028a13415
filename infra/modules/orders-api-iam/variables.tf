variable "project_name" {
  description = "Nombre del proyecto usado para generar nombres IAM cuando no se suministran."
  type        = string
  default     = "orders"
}

variable "environment" {
  description = "Ambiente incluido en los nombres y etiquetas de los recursos IAM."
  type        = string
  default     = "dev"
}

variable "role_name" {
  description = "Nombre exacto del rol de ejecucion de la API."
  type        = string
  default     = null
}

variable "policy_name" {
  description = "Nombre exacto de la politica administrada de acceso a DynamoDB."
  type        = string
  default     = null
}

variable "dynamodb_table_arn" {
  description = "ARN de la tabla de ordenes entregado por el modulo dynamodb-orders."
  type        = string
  default     = null
}

variable "table_arn" {
  description = "Alias del ARN de la tabla para composiciones con nombres cortos."
  type        = string
  default     = null
}

variable "orders_table_arn" {
  description = "Alias semantico del ARN de la tabla del dominio de ordenes."
  type        = string
  default     = null
}

variable "gsi_name" {
  description = "Nombre del indice sobre el que la API puede ejecutar Query."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "orders_gsi_name" {
  description = "Alias opcional del nombre del indice de ordenes."
  type        = string
  default     = null
}

variable "trusted_service_principals" {
  description = "Principales de servicio autorizados para asumir el rol; no se aceptan usuarios ni claves estaticas."
  type        = list(string)
  default     = ["lambda.amazonaws.com"]

  validation {
    condition     = length(var.trusted_service_principals) > 0
    error_message = "Debe existir al menos un principal de servicio para el rol."
  }
}

variable "service_principals" {
  description = "Alias opcional de trusted_service_principals para entornos ECS, EKS o Lambda."
  type        = list(string)
  default     = null
}

variable "path" {
  description = "Ruta IAM comun para el rol y la politica administrada."
  type        = string
  default     = "/"
}

variable "permissions_boundary_arn" {
  description = "ARN opcional de un limite de permisos exigido por la organizacion."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas adicionales para el rol y la politica."
  type        = map(string)
  default     = {}
}