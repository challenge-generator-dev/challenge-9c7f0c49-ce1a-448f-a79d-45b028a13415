output "orders_table_name" {
  description = "Nombre fisico de la tabla DynamoDB donde se persisten las ordenes."
  value       = module.dynamodb_orders.orders_table_name
}

output "orders_table_arn" {
  description = "ARN de la tabla de ordenes entregado a la configuracion de permisos de la API."
  value       = module.dynamodb_orders.orders_table_arn
}

output "orders_table_gsi_name" {
  description = "Nombre del indice global secundario usado para listar ordenes sin ejecutar Scan."
  value       = module.dynamodb_orders.gsi_name
}

output "orders_api_role_name" {
  description = "Nombre del rol IAM que asume el entorno de ejecucion de la API de ordenes."
  value       = module.orders_api_iam.role_name
}

output "orders_api_role_arn" {
  description = "ARN del rol IAM de ejecucion que debe asignarse a la API o funcion que atiende las ordenes."
  value       = module.orders_api_iam.role_arn
}

output "orders_api_policy_name" {
  description = "Nombre de la politica administrada que limita el acceso de la API a DynamoDB."
  value       = module.orders_api_iam.policy_name
}

output "orders_api_policy_arn" {
  description = "ARN de la politica IAM asociada al rol de ejecucion de la API de ordenes."
  value       = module.orders_api_iam.policy_arn
}