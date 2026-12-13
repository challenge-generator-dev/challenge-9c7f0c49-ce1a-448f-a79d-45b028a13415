/**
 * Puerto para consultar estado y ejecutar borrado condicionado de órdenes.
 * Define la interfaz que el dominio espera para operaciones de eliminación,
 * permitiendo que la implementación concreta (DynamoDB, in-memory, etc.)
 * sea reemplazable sin afectar la lógica de negocio.
 */
export interface OrderDeletionStore {
    /**
     * Consulta el estado actual de una orden para determinar si puede ser eliminada.
     * @param orderId Identificador único de la orden.
     * @returns El estado de la orden si existe, o `null` si no existe.
     * @throws OrderError si ocurre un error de infraestructura (ej. DynamoDB no disponible).
     */
    findStatus(orderId: string): Promise<OrderStatus | null>;

    /**
     * Elimina una orden si su estado coincide con el esperado.
     * @param orderId Identificador único de la orden.
     * @param status Estado requerido para permitir la eliminación.
     * @returns `true` si la orden fue eliminada, `false` si no cumplía la condición.
     * @throws OrderError si ocurre un error de infraestructura.
     */
    deleteIfStatus(orderId: string, status: OrderStatus): Promise<boolean>;
}