import { useMemo } from 'react';

import { OrdersPage } from './OrdersPage';
import { HttpOrdersApi } from '../features/orders/api/http-orders-api';
import type { OrdersApi } from '../features/orders/api/orders-api.port';
import { OrdersProvider } from '../features/orders/state/orders-state';

// La composicion raiz es el unico lugar que conoce el adaptador HTTP.
// La UI recibe el puerto OrdersApi y no construye URLs ni usa fetch directamente.
export function App() {
  const ordersApi = useMemo<OrdersApi>(() => new HttpOrdersApi(), []);

  return (
    <OrdersProvider api={ordersApi}>
      <div className="app-shell">
        <header className="app-shell__header">
          <h1>Ordenes</h1>
          <p>
            Crea, consulta, actualiza y elimina ordenes. Los cambios se persisten
            en el servicio y la interfaz refleja la version confirmada.
          </p>
        </header>
        <OrdersPage api={ordersApi} ordersApi={ordersApi} />
      </div>
    </OrdersProvider>
  );
}

export default App;