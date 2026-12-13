// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  createContext,
  useCallback,
  useContext,
  type ReactNode,
} from 'react';
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import { ApiClientError } from '../api/api-error';
import type { OrdersApi } from '../api/orders-api.port';
import type {
  CreateOrderRequest,
  DeleteOrderResult,
  Order,
  UpdateOrderRequest,
} from '../model/order';

const ORDERS_API_UNAVAILABLE =
  'La API de ordenes no esta disponible. Recarga la pagina o intenta mas tarde.';
const LIST_ERROR_FALLBACK = 'No fue posible cargar las ordenes.';
const DETAIL_ERROR_FALLBACK = 'No fue posible cargar la orden solicitada.';

export const ordersQueryKeys = {
  all: ['orders'] as const,
  list: () => [...ordersQueryKeys.all, 'list'] as const,
  detail: (id: string) => [...ordersQueryKeys.all, 'detail', id] as const,
};

export interface OrdersStateValue {
  readonly apiAvailable: boolean;
  readonly orders: Order[];
  readonly isLoading: boolean;
  readonly isFetching: boolean;
  readonly isError: boolean;
  readonly error: unknown;
  readonly errorMessage: string | null;
  readonly refetchOrders: () => Promise<void>;
  readonly getOrder: (id: string) => Promise<Order>;
  readonly createOrder: (input: CreateOrderRequest) => Promise<Order>;
  readonly updateOrder: (id: string, input: UpdateOrderRequest) => Promise<Order>;
  readonly deleteOrder: (id: string) => Promise<DeleteOrderResult>;
  readonly isCreating: boolean;
  readonly isUpdating: boolean;
  readonly isDeleting: boolean;
  readonly createError: unknown;
  readonly updateError: unknown;
  readonly deleteError: unknown;
  readonly resetMutationErrors: () => void;
}

export interface OrdersProviderProps {
  readonly children: ReactNode;
  readonly api?: OrdersApi | null;
  readonly ordersApi?: OrdersApi | null;
  readonly queryClient?: QueryClient;
}

interface OrdersRuntimeProviderProps {
  readonly api: OrdersApi | null;
  readonly children: ReactNode;
}

const OrdersApiContext = createContext<OrdersApi | null>(null);
const OrdersStateContext = createContext<OrdersStateValue | null>(null);

function createOrdersQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: 1,
        refetchOnWindowFocus: false,
        staleTime: 10_000,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}

function requireApi(api: OrdersApi | null): OrdersApi {
  if (api === null) {
    throw new Error(ORDERS_API_UNAVAILABLE);
  }
  return api;
}

function resolveErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiClientError) {
    const safeMessage = error.safeMessage;
    if (safeMessage.trim().length > 0) {
      return safeMessage;
    }
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallback;
}

function OrdersRuntimeProvider({ api, children }: OrdersRuntimeProviderProps) {
  const queryClient = useQueryClient();

  const listQuery = useQuery({
    queryKey: ordersQueryKeys.list(),
    queryFn: ({ signal }) => requireApi(api).listOrders({ signal }),
    enabled: api!== null,
    staleTime: 15_000,
  });

  const invalidateOrders = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ordersQueryKeys.all });
  }, [queryClient]);

  const createMutation = useMutation({
    mutationFn: (input: CreateOrderRequest) => requireApi(api).createOrder(input),
    onSuccess: async (order) => {
      queryClient.setQueryData(ordersQueryKeys.detail(order.id), order);
      await invalidateOrders();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateOrderRequest }) =>
      requireApi(api).updateOrder(id, input),
    onSuccess: async (order) => {
      queryClient.setQueryData(ordersQueryKeys.detail(order.id), order);
      await invalidateOrders();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => requireApi(api).deleteOrder(id),
    onSuccess: async (result) => {
      if (result.deleted) {
        queryClient.removeQueries({ queryKey: ordersQueryKeys.detail(result.id) });
      }
      await invalidateOrders();
    },
  });

  const createOrder = useCallback(
    (input: CreateOrderRequest) => createMutation.mutateAsync(input),
    [createMutation.mutateAsync],
  );

  const updateOrder = useCallback(
    (id: string, input: UpdateOrderRequest) =>
      updateMutation.mutateAsync({ id, input }),
    [updateMutation.mutateAsync],
  );

  const deleteOrder = useCallback(
    (id: string) => deleteMutation.mutateAsync(id),
    [deleteMutation.mutateAsync],
  );

  const getOrder = useCallback(
    async (id: string) => {
      const client = requireApi(api);
      return queryClient.fetchQuery({
        queryKey: ordersQueryKeys.detail(id),
        queryFn: ({ signal }) => client.getOrder(id, { signal }),
        staleTime: 15_000,
      });
    },
    [api, queryClient],
  );

  const refetchOrders = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ordersQueryKeys.list() });
  }, [queryClient]);

  const resetMutationErrors = useCallback(() => {
    createMutation.reset();
    updateMutation.reset();
    deleteMutation.reset();
  }, [createMutation.reset, updateMutation.reset, deleteMutation.reset]);

  const listError = listQuery.error;
  const errorMessage =
    listError === null || listError === undefined
     ? null
      : resolveErrorMessage(listError, LIST_ERROR_FALLBACK);

  const value: OrdersStateValue = {
    apiAvailable: api!== null,
    orders: listQuery.data?? [],
    isLoading: listQuery.isLoading,
    isFetching: listQuery.isFetching,
    isError: listQuery.isError,
    error: listQuery.error?? null,
    errorMessage,
    refetchOrders,
    getOrder,
    createOrder,
    updateOrder,
    deleteOrder,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    createError: createMutation.error?? null,
    updateError: updateMutation.error?? null,
    deleteError: deleteMutation.error?? null,
    resetMutationErrors,
  };

  return (
    <OrdersApiContext.Provider value={api}>
      <OrdersStateContext.Provider value={value}>
        {children}
      </OrdersStateContext.Provider>
    </OrdersApiContext.Provider>
  );
}

export function OrdersProvider({
  children,
  api,
  ordersApi,
  queryClient,
}: OrdersProviderProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrdersProvider');
}

export function useOrdersApi(): OrdersApi {
  const api = useContext(OrdersApiContext);
  if (api === null) {
    throw new Error(
      'useOrdersApi debe usarse dentro de OrdersProvider con una API de ordenes configurada.',
    );
  }
  return api;
}

export function useOrdersState(): OrdersStateValue {
  const state = useContext(OrdersStateContext);
  if (state === null) {
    throw new Error('useOrdersState debe usarse dentro de OrdersProvider.');
  }
  return state;
}

export const useOrders = useOrdersState;

export function describeOrdersError(error: unknown): string {
  return resolveErrorMessage(error, DETAIL_ERROR_FALLBACK);
}