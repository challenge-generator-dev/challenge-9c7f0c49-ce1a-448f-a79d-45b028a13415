variable "project_name" {
  description = "Nombre del proyecto usado para construir un nombre de tabla cuando no se indica uno explicito."
  type        = string
  default     = "orders"
}

variable "environment" {
  description = "Ambiente incluido en el nombre generado y en las etiquetas del recurso."
  type        = string
  default     = "dev"
}

variable "table_name" {
  description = "Nombre fisico exacto de la tabla de ordenes."
  type        = string
  default     = null
}

variable "orders_table_name" {
  description = "Nombre alternativo de la tabla para la composicion del dominio de ordenes."
  type        = string
  default     = null
}

variable "dynamodb_table_name" {
  description = "Nombre alternativo de la tabla para composiciones orientadas a DynamoDB."
  type        = string
  default     = null
}

variable "billing_mode" {
  description = "Modo de facturacion; se restringe a PAY_PER_REQUEST para alinear costos con la demanda."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = var.billing_mode == "PAY_PER_REQUEST"
    error_message = "La tabla de ordenes debe usar PAY_PER_REQUEST."
  }
}

variable "partition_key_name" {
  description = "Nombre del atributo que actua como clave de particion de cada orden."
  type        = string
  default     = "id"
}

variable "hash_key" {
  description = "Alias opcional de partition_key_name."
  type        = string
  default     = null
}

variable "gsi_name" {
  description = "Nombre del indice global secundario para consultas por entidad y fecha."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "orders_gsi_name" {
  description = "Alias opcional del nombre del indice global secundario."
  type        = string
  default     = null
}

variable "entity_type_attribute_name" {
  description = "Atributo de tipo string usado como clave de particion del indice."
  type        = string
  default     = "entityType"
}

variable "created_at_attribute_name" {
  description = "Atributo de fecha en formato ordenable usado como clave de ordenamiento del indice."
  type        = string
  default     = "createdAt"
}

variable "gsi_hash_key" {
  description = "Alias opcional del atributo de particion del indice."
  type        = string
  default     = null
}

variable "gsi_range_key" {
  description = "Alias opcional del atributo de ordenamiento del indice."
  type        = string
  default     = null
}

variable "gsi_projection_type" {
  description = "Proyeccion del indice; ALL permite devolver la orden completa sin lecturas adicionales."
  type        = string
  default     = "ALL"

  validation {
    condition     = contains(["ALL", "KEYS_ONLY", "INCLUDE"], var.gsi_projection_type)
    error_message = "gsi_projection_type debe ser ALL, KEYS_ONLY o INCLUDE."
  }
}

variable "point_in_time_recovery_enabled" {
  description = "Controla la recuperacion continua ante escrituras o eliminaciones accidentales."
  type        = bool
  default     = true
}

variable "enable_point_in_time_recovery" {
  description = "Alias opcional para point_in_time_recovery_enabled."
  type        = bool
  default     = null
}

variable "server_side_encryption_enabled" {
  description = "Controla el cifrado en reposo administrado por DynamoDB."
  type        = bool
  default     = true
}

variable "enable_server_side_encryption" {
  description = "Alias opcional para server_side_encryption_enabled."
  type        = bool
  default     = null
}

variable "deletion_protection_enabled" {
  description = "Impide eliminar la tabla mientras la proteccion este activa."
  type        = bool
  default     = false
}

variable "enable_deletion_protection" {
  description = "Alias opcional para deletion_protection_enabled."
  type        = bool
  default     = null
}

variable "table_class" {
  description = "Clase de almacenamiento de la tabla; STANDARD es adecuada para acceso transaccional frecuente."
  type        = string
  default     = "STANDARD"

  validation {
    condition     = contains(["STANDARD", "STANDARD_INFREQUENT_ACCESS"], var.table_class)
    error_message = "table_class debe ser STANDARD o STANDARD_INFREQUENT_ACCESS."
  }
}

variable "tags" {
  description = "Etiquetas adicionales aplicadas a la tabla."
  type        = map(string)
  default     = {}
}