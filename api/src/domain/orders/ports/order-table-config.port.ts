/**
 * Contrato de configuración de tabla e índice requerido por los adaptadores DynamoDB.
 * Define los parámetros mínimos que cualquier implementación debe proveer
 * para interactuar con la tabla de órdenes en DynamoDB.
 */
export interface OrderTableConfig {
    /**
     * Nombre de la tabla DynamoDB donde se almacenan las órdenes.
     */
    getTableName(): string;

    /**
     * Nombre del índice secundario global (GSI) utilizado para listar órdenes
     * ordenadas por fecha de creación.
     */
    getCreatedAtIndexName(): string;
}