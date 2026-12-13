output "table_name" {
  description = "Nombre fisico de la tabla de ordenes creada por el modulo."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla; se entrega al modulo IAM para limitar el ambito de la politica."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador de la tabla asignado por DynamoDB."
  value       = aws_dynamodb_table.orders.id
}

output "gsi_name" {
  description = "Nombre del indice usado por las consultas de listado."
  value       = local.index_name
}

output "gsi_arn" {
  description = "ARN especifico del indice, sin comodines para otros indices de la cuenta."
  value       = "${aws_dynamodb_table.orders.arn}/index/${local.index_name}"
}

output "dynamodb_table_name" {
  description = "Alias del nombre de tabla para composiciones que consumen salidas con prefijo DynamoDB."
  value       = aws_dynamodb_table.orders.name
}

output "dynamodb_table_arn" {
  description = "Alias del ARN de tabla para cablear la politica IAM por valores."
  value       = aws_dynamodb_table.orders.arn
}

output "orders_table_name" {
  description = "Alias semantico del nombre de la tabla del dominio de ordenes."
  value       = aws_dynamodb_table.orders.name
}

output "orders_table_arn" {
  description = "Alias semantico del ARN de la tabla del dominio de ordenes."
  value       = aws_dynamodb_table.orders.arn
}