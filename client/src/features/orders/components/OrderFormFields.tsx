// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useId, type CSSProperties, type ReactNode } from 'react';
import type { OrderItemInput } from '../model/order';

export type OrderFormFieldName = 'customerId' | 'description';
export type OrderFormItemFieldName = keyof OrderItemInput;
export type OrderFormItemFieldErrors = Partial<Record<OrderFormItemFieldName, string>>;

export interface OrderFormValues {
  customerId: string;
  description: string;
}

export interface OrderFormFieldsErrors {
  customerId?: string;
  description?: string;
  items?: string;
  itemErrors?: Record<number, OrderFormItemFieldErrors>;
}

export type OrderFormFieldsChangeHandler = (
  field: OrderFormFieldName,
  value: string,
) => void;

export interface OrderFormFieldsProps {
  customerId?: string;
  description?: string;
  values?: Partial<OrderFormValues>;
  errors?: OrderFormFieldsErrors;
  fieldErrors?: OrderFormFieldsErrors;
  onChange?: OrderFormFieldsChangeHandler;
  onFieldChange?: OrderFormFieldsChangeHandler;
  onValueChange?: (values: OrderFormValues) => void;
  onCustomerChange?: (value: string) => void;
  onDescriptionChange?: (value: string) => void;
  onBlur?: (field: OrderFormFieldName) => void;
  disabled?: boolean;
  required?: boolean;
  idPrefix?: string;
  showCustomerId?: boolean;
  includeCustomerId?: boolean;
  customerIdReadOnly?: boolean;
  readOnlyCustomerId?: boolean;
  customerLabel?: string;
  descriptionLabel?: string;
  descriptionRows?: number;
  autoFocusCustomerId?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

const fieldsetStyle: CSSProperties = {
  display: 'grid',
  gap: '1rem',
  minWidth: 0,
  margin: 0,
  padding: 0,
  border: 0,
};

const labelStyle: CSSProperties = {
  display: 'inline-block',
  marginBottom: '0.375rem',
  fontWeight: 600,
};

const inputBaseStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  boxSizing: 'border-box',
  minHeight: '2.5rem',
  padding: '0.625rem 0.75rem',
  border: '1px solid #64748b',
  borderRadius: '0.375rem',
  background: '#ffffff',
  color: '#0f172a',
  font: 'inherit',
  lineHeight: 1.4,
};

const helpStyle: CSSProperties = {
  margin: '0.375rem 0 0',
  color: '#475569',
  fontSize: '0.875rem',
  lineHeight: 1.4,
};

const errorStyle: CSSProperties = {
  margin: '0.375rem 0 0',
  color: '#991b1b',
  fontSize: '0.875rem',
  fontWeight: 600,
  lineHeight: 1.4,
};

function firstDefined(...values: Array<string | undefined>): string | undefined {
  return values.find((value): value is string => typeof value === 'string' && value.length > 0);
}

export function OrderFormFields({
  customerId,
  description,
  values,
  errors,
  fieldErrors,
  onChange,
  onFieldChange,
  onValueChange,
  onCustomerChange,
  onDescriptionChange,
  onBlur,
  disabled = false,
  required = false,
  idPrefix,
  showCustomerId = true,
  includeCustomerId,
  customerIdReadOnly = false,
  readOnlyCustomerId = false,
  customerLabel = 'Cliente',
  descriptionLabel = 'Descripción',
  descriptionRows = 4,
  autoFocusCustomerId = false,
  className,
  style,
  children,
}: OrderFormFieldsProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrderFormFields');
}

export type OrderFormFieldsValues = OrderFormValues;

export default OrderFormFields;