output "role_id" {
  description = "Identificador del rol IAM que la API de ordenes usa como identidad de ejecucion."
  value       = aws_iam_role.orders_api.id
}

output "role_name" {
  description = "Nombre fisico del rol IAM, util para asociaciones y diagnostico operativo."
  value       = aws_iam_role.orders_api.name
}

output "role_arn" {
  description = "ARN del rol que debe configurar el entorno de ejecucion de la API."
  value       = aws_iam_role.orders_api.arn
}

output "role_unique_id" {
  description = "Identificador unico asignado por IAM para referencias estables del rol."
  value       = aws_iam_role.orders_api.unique_id
}

output "role_path" {
  description = "Ruta IAM del rol de ejecucion de la API de ordenes."
  value       = aws_iam_role.orders_api.path
}

output "policy_id" {
  description = "Identificador de la politica administrada que limita el acceso a DynamoDB."
  value       = aws_iam_policy.orders_dynamodb.id
}

output "policy_name" {
  description = "Nombre fisico de la politica administrada de acceso a la tabla de ordenes."
  value       = aws_iam_policy.orders_dynamodb.name
}

output "policy_arn" {
  description = "ARN de la politica asociada al rol para operar unicamente sobre la tabla y su indice."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "policy_path" {
  description = "Ruta IAM de la politica administrada de acceso a DynamoDB."
  value       = aws_iam_policy.orders_dynamodb.path
}

output "iam_role_arn" {
  description = "Alias del ARN del rol para composiciones raiz con nomenclatura IAM explicita."
  value       = aws_iam_role.orders_api.arn
}

output "iam_policy_arn" {
  description = "Alias del ARN de la politica para composiciones raiz con nomenclatura IAM explicita."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "orders_api_role_name" {
  description = "Alias semantico del nombre del rol de ejecucion de la API de ordenes."
  value       = aws_iam_role.orders_api.name
}

output "orders_api_role_arn" {
  description = "Alias semantico del ARN del rol para entregar la identidad al adaptador de ejecucion."
  value       = aws_iam_role.orders_api.arn
}

output "orders_api_policy_name" {
  description = "Alias semantico del nombre de la politica de persistencia de ordenes."
  value       = aws_iam_policy.orders_dynamodb.name
}

output "orders_api_policy_arn" {
  description = "Alias semantico del ARN de la politica para auditoria y salidas del entorno."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "dynamodb_policy_arn" {
  description = "ARN de la politica DynamoDB para consumidores que distinguen este permiso de otros permisos de la API."
  value       = aws_iam_policy.orders_dynamodb.arn
}