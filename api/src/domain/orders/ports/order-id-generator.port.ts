/**
 * Puerto para generar identidades únicas de órdenes.
 * Permite desacoplar el dominio de la tecnología de generación (UUID, ULID, AWS SDK, etc.).
 */
export interface OrderIdGenerator {
    /**
     * Genera un identificador único para una nueva orden.
     * @returns Un string que representa el ID único.
     */
    generate(): string;
}