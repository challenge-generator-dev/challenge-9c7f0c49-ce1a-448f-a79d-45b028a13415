project_name                         = "orders"
environment                          = "dev"
aws_region                           = "us-east-1"
service_name                         = "orders-api"
orders_table_name                    = "orders-dev"
orders_gsi_name                      = "entityType-createdAt-index"
orders_api_role_name                 = "orders-dev-api-execution"
orders_api_policy_name               = "orders-dev-api-dynamodb"
trusted_service_principals           = ["lambda.amazonaws.com"]
billing_mode                         = "PAY_PER_REQUEST"
point_in_time_recovery_enabled       = true
server_side_encryption_enabled       = true
deletion_protection_enabled          = false

tags = {
  Application = "orders"
  Component   = "orders-api"
  Domain      = "order-management"
  Environment = "dev"
  ManagedBy   = "terraform"
  Owner       = "platform-engineering"
}