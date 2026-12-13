import type {
  CreateOrderRequest,
  DeleteOrderResult,
  Order,
  UpdateOrderRequest,
} from '../model/order';

/** Opciones transversales que no forman parte del cuerpo de las operaciones. */
export interface OrdersApiRequestOptions {
  /** Permite cancelar la peticion cuando el componente se desmonta o cambia la seleccion. */
  signal?: AbortSignal;
}

/**
 * Puerto de salida del feature de ordenes.
 *
 * Los componentes dependen de esta abstraccion y no de fetch, de una URL
 * concreta ni de un SDK de persistencia. Las cinco operaciones representan
 * exactamente el contrato HTTP publicado por la API.
 */
export interface OrdersApi {
  createOrder(
    request: CreateOrderRequest,
    options?: OrdersApiRequestOptions,
  ): Promise<Order>;

  listOrders(options?: OrdersApiRequestOptions): Promise<Order[]>;

  getOrder(id: string, options?: OrdersApiRequestOptions): Promise<Order>;

  updateOrder(
    id: string,
    request: UpdateOrderRequest,
    options?: OrdersApiRequestOptions,
  ): Promise<Order>;

  deleteOrder(
    id: string,
    options?: OrdersApiRequestOptions,
  ): Promise<DeleteOrderResult>;
}

/** Alias utiles para expresar el rol del puerto en pruebas y adaptadores. */
export type OrdersApiPort = OrdersApi;
export type OrdersApiClient = OrdersApi;