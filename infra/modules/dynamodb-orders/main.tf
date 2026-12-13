locals {
  table_name = coalesce(
    var.table_name,
    var.orders_table_name,
    var.dynamodb_table_name,
    "${var.project_name}-orders-${var.environment}"
  )

  partition_key = coalesce(var.hash_key, var.partition_key_name)
  index_name    = coalesce(var.orders_gsi_name, var.gsi_name)
  index_hash_key = coalesce(
    var.gsi_hash_key,
    var.entity_type_attribute_name
  )
  index_range_key = coalesce(
    var.gsi_range_key,
    var.created_at_attribute_name
  )

  point_in_time_recovery_enabled = (
    var.enable_point_in_time_recovery == null
    ? var.point_in_time_recovery_enabled
    : var.enable_point_in_time_recovery
  )
  server_side_encryption_enabled = (
    var.enable_server_side_encryption == null
    ? var.server_side_encryption_enabled
    : var.enable_server_side_encryption
  )
  deletion_protection_enabled = (
    var.enable_deletion_protection == null
    ? var.deletion_protection_enabled
    : var.enable_deletion_protection
  )

  common_tags = merge(
    var.tags,
    {
      Name        = local.table_name
      Environment = var.environment
      Component   = "orders-dynamodb"
      ManagedBy   = "terraform"
    }
  )
}

# La clave id identifica cada orden. El GSI evita un Scan al listar por tipo y fecha.
resource "aws_dynamodb_table" "orders" {
  name         = local.table_name
  billing_mode = var.billing_mode
  hash_key     = local.partition_key
  table_class  = var.table_class

  attribute {
    name = local.partition_key
    type = "S"
  }

  attribute {
    name = local.index_hash_key
    type = "S"
  }

  attribute {
    name = local.index_range_key
    type = "S"
  }

  global_secondary_index {
    name            = local.index_name
    hash_key        = local.index_hash_key
    range_key       = local.index_range_key
    projection_type = var.gsi_projection_type
  }

  point_in_time_recovery {
    enabled = local.point_in_time_recovery_enabled
  }

  server_side_encryption {
    enabled = local.server_side_encryption_enabled
  }

  deletion_protection_enabled = local.deletion_protection_enabled

  tags = local.common_tags
}