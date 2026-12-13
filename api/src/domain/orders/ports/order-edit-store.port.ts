import { Order } from '../order.model';

/**
 * Puerto de lectura y actualización condicional de órdenes.
 * Usado por las reglas de edición para recuperar y modificar órdenes
 * sin acoplarse a DynamoDB.
 */
export interface OrderEditStore {
    /**
     * Recupera una orden por su ID.
     * @param orderId Identificador de la orden.
     * @returns La orden si existe, o null si no existe.
     * @throws OrderStorageError si ocurre un error de almacenamiento no recuperable.
     */
    getById(orderId: string): Promise<Order | null>;

    /**
     * Actualiza una orden con condición de versión.
     * @param order Orden con los cambios aplicados.
     * @param expectedVersion Versión esperada para detectar cambios concurrentes.
     * @throws OrderNotFoundError si la orden no existe.
     * @throws OrderVersionMismatchError si la versión no coincide (cambio concurrente).
     * @throws OrderStorageError si ocurre un error de almacenamiento no recuperable.
     */
    update(order: Order, expectedVersion: number): Promise<void>;
}