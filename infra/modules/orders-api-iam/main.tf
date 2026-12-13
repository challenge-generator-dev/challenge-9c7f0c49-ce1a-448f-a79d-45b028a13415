locals {
  table_arn = try(
    coalesce(
      var.dynamodb_table_arn,
      var.table_arn,
      var.orders_table_arn
    ),
    ""
  )

  index_name = coalesce(var.orders_gsi_name, var.gsi_name)
  index_arn  = "${local.table_arn}/index/${local.index_name}"

  role_name = coalesce(
    var.role_name,
    "${var.project_name}-orders-api-${var.environment}"
  )
  policy_name = coalesce(
    var.policy_name,
    "${var.project_name}-orders-dynamodb-${var.environment}"
  )

  trusted_service_principals = (
    var.service_principals == null
    ? var.trusted_service_principals
    : var.service_principals
  )

  common_tags = merge(
    var.tags,
    {
      Name        = local.role_name
      Environment = var.environment
      Component   = "orders-api-iam"
      ManagedBy   = "terraform"
    }
  )
}

data "aws_iam_policy_document" "orders_api_assume_role" {
  statement {
    sid     = "OrdersApiAssumeRole"
    effect  = "Allow"
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = local.trusted_service_principals
    }
  }
}

# La politica separa operaciones de items y consultas del indice: no incluye Scan
# ni acciones administrativas, y limita los recursos a la tabla y su indice.
data "aws_iam_policy_document" "orders_dynamodb_access" {
  statement {
    sid    = "OrdersTableItemAccess"
    effect = "Allow"
    actions = [
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:UpdateItem",
      "dynamodb:DeleteItem",
      "dynamodb:Query"
    ]
    resources = [local.table_arn]
  }

  statement {
    sid    = "OrdersStatusIndexQuery"
    effect = "Allow"
    actions = [
      "dynamodb:Query"
    ]
    resources = [local.index_arn]
  }
}

resource "aws_iam_role" "orders_api" {
  name                 = local.role_name
  path                 = var.path
  description          = "Rol de ejecucion con acceso minimo a la tabla DynamoDB de ordenes."
  assume_role_policy   = data.aws_iam_policy_document.orders_api_assume_role.json
  permissions_boundary = var.permissions_boundary_arn

  tags = local.common_tags
}

resource "aws_iam_policy" "orders_dynamodb" {
  name        = local.policy_name
  path        = var.path
  description = "Permite las cinco operaciones DynamoDB usadas por los adaptadores de ordenes."
  policy      = data.aws_iam_policy_document.orders_dynamodb_access.json

  tags = local.common_tags

  lifecycle {
    precondition {
      condition     = local.table_arn != ""
      error_message = "Debe suministrarse dynamodb_table_arn, table_arn u orders_table_arn."
    }
  }
}

resource "aws_iam_role_policy_attachment" "orders_dynamodb" {
  role       = aws_iam_role.orders_api.name
  policy_arn = aws_iam_policy.orders_dynamodb.arn
}