/**
 * Puerto de escritura de órdenes definido por el dominio.
 * El dominio delega en este puerto para persistir nuevas órdenes,
 * sin conocer la tecnología subyacente (DynamoDB, SQL, etc.).
 */
export interface OrderWriter {
    /**
     * Persiste una orden nueva.
     * @param order La orden a persistir. Debe tener identidad generada y estado inicial válido.
     * @throws OrderConflictError si la identidad ya existe.
     * @throws OrderStorageError si ocurre un error de almacenamiento no recuperable.
     */
    save(order: Order): Promise<void>;
}