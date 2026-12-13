import { useMemo, useRef } from 'react';
import type { OrderItemInput } from '../model/order';

export interface OrderItemsEditorProps {
  items: OrderItemInput[];
  onChange: (items: OrderItemInput[]) => void;
  idPrefix?: string;
  disabled?: boolean;
  showValidation?: boolean;
  maxItems?: number;
  locale?: string;
  currency?: string;
}

export interface OrderItemRowErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

interface EditableItemRow {
  key: string;
  productId: string;
  quantity: string;
  unitPrice: string;
}

let rowSequence = 0;

function createRowKey(): string {
  rowSequence += 1;
  return `order-item-row-${rowSequence}`;
}

function createEmptyRow(): EditableItemRow {
  return { key: createRowKey(), productId: '', quantity: '1', unitPrice: '' };
}

function toEditableRow(item: OrderItemInput): EditableItemRow {
  return {
    key: createRowKey(),
    productId: item.productId,
    quantity: Number.isFinite(item.quantity)? String(item.quantity) : '',
    unitPrice: Number.isFinite(item.unitPrice)? String(item.unitPrice) : '',
  };
}

export function parseQuantityInput(raw: string): number {
  const normalized = raw.trim();
  if (!/^\d+$/.test(normalized)) {
    return Number.NaN;
  }
  const value = Number(normalized);
  return Number.isSafeInteger(value)? value : Number.NaN;
}

export function parseUnitPriceInput(raw: string): number {
  const normalized = raw.trim().replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return Number.NaN;
  }
  const value = Number(normalized);
  return Number.isFinite(value)? value : Number.NaN;
}

function toOrderItemInput(row: EditableItemRow): OrderItemInput {
  const quantity = parseQuantityInput(row.quantity);
  const unitPrice = parseUnitPriceInput(row.unitPrice);
  return {
    productId: row.productId.trim(),
    quantity: Number.isNaN(quantity)? 0 : quantity,
    unitPrice: Number.isNaN(unitPrice)? 0 : unitPrice,
  };
}

export function calculateOrderItemsTotal(items: OrderItemInput[]): number {
  return items.reduce((total, item) => {
    if (!Number.isFinite(item.quantity) ||!Number.isFinite(item.unitPrice)) {
      return total;
    }
    return total + item.quantity * item.unitPrice;
  }, 0);
}

function validateRows(rows: EditableItemRow[]): Record<string, OrderItemRowErrors> {
  const errors: Record<string, OrderItemRowErrors> = {};
  rows.forEach((row) => {
    const rowErrors: OrderItemRowErrors = {};
    const productId = row.productId.trim();
    const quantity = parseQuantityInput(row.quantity);
    const unitPrice = parseUnitPriceInput(row.unitPrice);

    if (productId.length === 0) {
      rowErrors.productId = 'Ingresa el identificador del producto.';
    } else if (productId.length > 64) {
      rowErrors.productId = 'El identificador no puede superar 64 caracteres.';
    }

    if (row.quantity.trim().length === 0) {
      rowErrors.quantity = 'Ingresa la cantidad.';
    } else if (Number.isNaN(quantity)) {
      rowErrors.quantity = 'La cantidad debe ser un entero positivo.';
    } else if (quantity < 1 || quantity > 100000) {
      rowErrors.quantity = 'La cantidad debe estar entre 1 y 100000.';
    }

    if (row.unitPrice.trim().length === 0) {
      rowErrors.unitPrice = 'Ingresa el precio unitario.';
    } else if (Number.isNaN(unitPrice)) {
      rowErrors.unitPrice = 'Usa un valor numérico con máximo dos decimales.';
    } else if (unitPrice < 0 || unitPrice > 1000000000) {
      rowErrors.unitPrice = 'El precio debe estar entre 0 y 1000000000.';
    }

    if (Object.keys(rowErrors).length > 0) {
      errors[row.key] = rowErrors;
    }
  });
  return errors;
}

export function OrderItemsEditor({
  items,
  onChange,
  idPrefix = 'order-items',
  disabled = false,
  showValidation = false,
  maxItems = 50,
  locale = 'es-CO',
  currency = 'COP',
}: OrderItemsEditorProps) {
  const rows = useMemo(() => items.length > 0? items.map(toEditableRow) : [createEmptyRow()], [items]);
  const errorsByKey = useMemo(() => validateRows(rows), [rows]);
  const draftItems = useMemo(() => rows.map(toOrderItemInput), [rows]);
  const total = useMemo(() => calculateOrderItemsTotal(draftItems), [draftItems]);

  const visibleErrors = useMemo(() => {
    if (showValidation) {
      return errorsByKey;
    }
    return Object.fromEntries(
      Object.entries(errorsByKey).filter(([key]) => touchedKeys.has(key)),
    ) as Record<string, OrderItemRowErrors>;
  }, [errorsByKey, showValidation, touchedKeys]);

  const visibleErrorCount = Object.values(visibleErrors).reduce(
    (count, rowErrors) => count + Object.keys(rowErrors).length,
    0,
  );

  function notifyChange(nextRows: EditableItemRow[]): void {
    const nextItems = nextRows.map(toOrderItemInput);
    lastNotifiedItems.current = JSON.stringify(nextItems);
    onChange(nextItems);
  }

  function updateRow(key: string, patch: Partial<Omit<EditableItemRow, 'key'>>): void {
    const nextRows = rows.map((row) => (row.key === key? {...row,...patch } : row));
    setRows(nextRows);
    notifyChange(nextRows);
  }

  function markTouched(key: string): void {
    setTouchedKeys((current) => {
      if (current.has(key)) {
        return current;
      }
      const next = new Set(current);
      next.add(key);
      return next;
    });
  }

  function addItem(): void {
    if (disabled || rows.length >= maxItems) {
      return;
    }
    const nextRows = [...rows, createEmptyRow()];
    setRows(nextRows);
    notifyChange(nextRows);
  }

  function removeItem(key: string): void {
    if (disabled) {
      return;
    }
    const nextRows = rows.filter((row) => row.key!== key);
    setRows(nextRows);
    setTouchedKeys((current) => {
      const next = new Set(current);
      next.delete(key);
      return next;
    });
    notifyChange(nextRows);
  }

  function formatCurrency(value: number): string {
    const safeValue = Number.isFinite(value)? value : 0;
    try {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        maximumFractionDigits: 2,
      }).format(safeValue);
    } catch {
      return `${currency} ${safeValue.toFixed(2)}`;
    }
  }

  const isAtLimit = rows.length >= maxItems;

  return (
    <fieldset
      className="order-items-editor"
      disabled={disabled}
      aria-describedby={`${idPrefix}-summary`}
      style={{ border: 0, margin: 0, padding: 0, minInlineSize: 0 }}
    >
      <legend style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Items de la orden</legend>

      {rows.length === 0? (
        <p className="order-items-editor__empty">
          La orden no tiene items. Agrega al menos un producto para poder guardarla.
        </p>
      ) : null}

      <ol
        className="order-items-editor__rows"
        style={{ display: 'grid', gap: '0.85rem', listStyle: 'none', margin: 0, padding: 0 }}
      >
        {rows.map((row, index) => {
          const rowErrors = visibleErrors[row.key];
          const productIdErrorId = `${idPrefix}-${index}-product-error`;
          const quantityErrorId = `${idPrefix}-${index}-quantity-error`;
          const priceErrorId = `${idPrefix}-${index}-price-error`;
          const lineTotal =
            (Number.isNaN(parseQuantityInput(row.quantity))? 0 : parseQuantityInput(row.quantity)) *
            (Number.isNaN(parseUnitPriceInput(row.unitPrice))? 0 : parseUnitPriceInput(row.unitPrice));

          return (
            <li
              key={row.key}
              className="order-items-editor__row"
              aria-label={`Item ${index + 1}`}
              style={{
                display: 'grid',
                gap: '0.65rem',
                gridTemplateColumns: 'repeat(auto-fit, minmax(10.5rem, 1fr))',
                alignItems: 'start',
                padding: '0.75rem',
                border: '1px solid #d7dce2',
                borderRadius: '0.5rem',
              }}
            >
              <div style={{ display: 'grid', gap: '0.25rem' }}>
                <label htmlFor={`${idPrefix}-${index}-product`}>Producto {index + 1}</label>
                <input
                  id={`${idPrefix}-${index}-product`}
                  name={`items[${index}].productId`}
                  type="text"
                  value={row.productId}
                  maxLength={80}
                  autoComplete="off"
                  disabled={disabled}
                  aria-invalid={Boolean(rowErrors?.productId)}
                  aria-describedby={rowErrors?.productId? productIdErrorId : undefined}
                  onChange={(event) => updateRow(row.key, { productId: event.target.value })}
                  onBlur={() => markTouched(row.key)}
                />
                {rowErrors?.productId? (
                  <span id={productIdErrorId} role="alert" style={{ color: '#9c1c1c' }}>
                    {rowErrors.productId}
                  </span>
                ) : null}
              </div>

              <div style={{ display: 'grid', gap: '0.25rem' }}>
                <label htmlFor={`${idPrefix}-${index}-quantity`}>Cantidad</label>
                <input
                  id={`${idPrefix}-${index}-quantity`}
                  name={`items[${index}].quantity`}
                  type="text"
                  inputMode="numeric"
                  value={row.quantity}
                  disabled={disabled}
                  aria-invalid={Boolean(rowErrors?.quantity)}
                  aria-describedby={rowErrors?.quantity? quantityErrorId : undefined}
                  onChange={(event) => updateRow(row.key, { quantity: event.target.value })}
                  onBlur={() => markTouched(row.key)}
                />
                {rowErrors?.quantity? (
                  <span id={quantityErrorId} role="alert" style={{ color: '#9c1c1c' }}>
                    {rowErrors.quantity}
                  </span>
                ) : null}
              </div>

              <div style={{ display: 'grid', gap: '0.25rem' }}>
                <label htmlFor={`${idPrefix}-${index}-price`}>Precio unitario</label>
                <input
                  id={`${idPrefix}-${index}-price`}
                  name={`items[${index}].unitPrice`}
                  type="text"
                  inputMode="decimal"
                  value={row.unitPrice}
                  disabled={disabled}
                  aria-invalid={Boolean(rowErrors?.unitPrice)}
                  aria-describedby={rowErrors?.unitPrice? priceErrorId : undefined}
                  onChange={(event) => updateRow(row.key, { unitPrice: event.target.value })}
                  onBlur={() => markTouched(row.key)}
                />
                {rowErrors?.unitPrice? (
                  <span id={priceErrorId} role="alert" style={{ color: '#9c1c1c' }}>
                    {rowErrors.unitPrice}
                  </span>
                ) : null}
              </div>

              <div
                className="order-items-editor__line-total"
                style={{ display: 'grid', gap: '0.4rem', alignContent: 'end' }}
              >
                <span>Subtotal: {formatCurrency(lineTotal)}</span>
                <button
                  type="button"
                  onClick={() => removeItem(row.key)}
                  disabled={disabled}
                  aria-label={`Eliminar item ${index + 1}`}
                >
                  Eliminar item
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      <div
        className="order-items-editor__actions"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.85rem' }}
      >
        <button type="button" onClick={addItem} disabled={disabled || isAtLimit}>
          Agregar item
        </button>
        {isAtLimit? (
          <span>Se alcanzó el máximo de {maxItems} items por orden.</span>
        ) : null}
      </div>

      <div
        id={`${idPrefix}-summary`}
        aria-live="polite"
        style={{ display: 'grid', gap: '0.25rem', marginTop: '0.75rem' }}
      >
        <strong>
          Total estimado ({draftItems.length} {draftItems.length === 1? 'item' : 'items'}):{' '}
          {formatCurrency(total)}
        </strong>
        {visibleErrorCount > 0? (
          <span role="alert" style={{ color: '#9c1c1c' }}>
            Corrige {visibleErrorCount}{' '}
            {visibleErrorCount === 1? 'campo marcado' : 'campos marcados'} antes de continuar.
          </span>
        ) : (
          <span>Los cambios se conservan mientras la API responde.</span>
        )}
      </div>
    </fieldset>
  );
}

export default OrderItemsEditor;