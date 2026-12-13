locals {
  resolved_orders_table_name = var.orders_table_name != null ? var.orders_table_name : (
    var.table_name != null ? var.table_name : var.dynamodb_table_name
  )

  resolved_gsi_name = var.gsi_name != null ? var.gsi_name : var.orders_gsi_name

  resolved_role_name = var.orders_api_role_name != null ? var.orders_api_role_name : (
    var.iam_role_name != null ? var.iam_role_name : var.role_name
  )

  resolved_policy_name = var.orders_api_policy_name != null ? var.orders_api_policy_name : (
    var.iam_policy_name != null ? var.iam_policy_name : var.policy_name
  )

  common_tags = merge(
    {
      Project     = var.project_name
      Environment = var.environment
      Component   = "orders-api"
      ManagedBy   = "Terraform"
    },
    var.tags
  )
}

provider "aws" {
  alias  = "orders_api"
  region = var.aws_region

  default_tags {
    tags = local.common_tags
  }
}

module "dynamodb_orders" {
  source = "./modules/dynamodb-orders"

  providers = {
    aws = aws.orders_api
  }

  project_name                  = var.project_name
  environment                   = var.environment
  table_name                    = local.resolved_orders_table_name
  gsi_name                      = local.resolved_gsi_name
  billing_mode                  = var.billing_mode
  point_in_time_recovery_enabled = var.point_in_time_recovery_enabled
  server_side_encryption_enabled = var.server_side_encryption_enabled
  deletion_protection_enabled    = var.deletion_protection_enabled
  tags                          = local.common_tags
}

module "orders_api_iam" {
  source = "./modules/orders-api-iam"

  providers = {
    aws = aws.orders_api
  }

  project_name              = var.project_name
  environment               = var.environment
  role_name                 = local.resolved_role_name
  policy_name               = local.resolved_policy_name
  dynamodb_table_arn        = module.dynamodb_orders.orders_table_arn
  gsi_name                  = module.dynamodb_orders.gsi_name
  trusted_service_principals = var.trusted_service_principals
  tags                      = local.common_tags
}