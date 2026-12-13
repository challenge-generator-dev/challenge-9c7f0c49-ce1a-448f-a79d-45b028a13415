import { OrderReadConsistencyContext } from '../order-read-consistency.model';
import { Order } from '../order.model';

/**
 * Puerto de consulta de órdenes con contexto de consistencia y límite de listado.
 * Define la interfaz que el dominio espera para operaciones de lectura,
 * permitiendo implementaciones concretas (DynamoDB, in-memory, etc.)
 * que respeten las políticas de consistencia y paginación.
 */
export interface OrderReader {
    /**
     * Lista órdenes con consistencia configurable y límite de resultados.
     * @param context Contexto de consistencia (strong/eventual) y motivo.
     * @param limit Número máximo de órdenes a retornar (mínimo 1, máximo 100).
     * @param lastEvaluatedKey Clave de paginación para resultados parciales.
     * @returns Lista de órdenes y clave de paginación para el siguiente lote.
     * @throws OrderError si ocurre un error de infraestructura.
     */
    listOrders(
        context: OrderReadConsistencyContext | undefined,
        limit: number,
        lastEvaluatedKey?: Record<string, any>
    ): Promise<{ orders: Order[]; lastEvaluatedKey?: Record<string, any> }>;

    /**
     * Obtiene una orden por su identificador con consistencia configurable.
     * @param orderId Identificador único de la orden.
     * @param context Contexto de consistencia (strong/eventual) y motivo.
     * @returns La orden si existe, o `null` si no existe.
     * @throws OrderError si ocurre un error de infraestructura.
     */
    getOrder(
        orderId: string,
        context: OrderReadConsistencyContext | undefined
    ): Promise<Order | null>;
}