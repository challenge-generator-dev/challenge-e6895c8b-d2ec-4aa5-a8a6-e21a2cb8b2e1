import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

import type { OrderItem } from '../domain/order.model';
import * as ButtonModule from '../../../shared/components/Button';
import * as TextFieldModule from '../../../shared/components/TextField';
import {
  DEFAULT_CURRENCY,
  DEFAULT_LOCALE,
  formatCurrency,
} from '../../../shared/lib/formatters';

export interface OrderItemFieldErrors {
  readonly productName?: string;
  readonly quantity?: string;
  readonly unitPrice?: string;
}

export interface OrderFormFieldsErrors {
  readonly customerName?: string;
  readonly items?: Readonly<Record<number, OrderItemFieldErrors>>;
}

export interface OrderFormFieldsProps {
  readonly customerName: string;
  readonly onCustomerNameChange: (customerName: string) => void;
  readonly items: readonly OrderItem[];
  readonly onItemsChange: (items: OrderItem[]) => void;
  readonly errors?: OrderFormFieldsErrors;
  readonly disabled?: boolean;
  readonly idPrefix?: string;
  readonly minItems?: number;
  readonly maxItems?: number;
  readonly currency?: string;
  readonly locale?: string;
  readonly showTotals?: boolean;
  readonly addItemLabel?: string;
}

interface ButtonAdapterProps {
  readonly children: ReactNode;
  readonly type?: 'button' | 'submit' | 'reset';
  readonly variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  readonly disabled?: boolean;
  readonly className?: string;
  readonly onClick?: () => void;
  readonly 'aria-label'?: string;
}

interface TextFieldAdapterProps {
  readonly id: string;
  readonly name: string;
  readonly label: string;
  readonly value: string;
  readonly type?: string;
  readonly placeholder?: string;
  readonly required?: boolean;
  readonly disabled?: boolean;
  readonly autoComplete?: string;
  readonly inputMode?: 'text' | 'decimal' | 'numeric';
  readonly min?: number;
  readonly step?: number | 'any';
  readonly error?: string;
  readonly errorMessage?: string;
  readonly onChange: (rawValue: unknown) => void;
  readonly onValueChange?: (value: string) => void;
}

type ButtonComponent = (props: ButtonAdapterProps) => ReactElement | null;
type TextFieldComponent = (props: TextFieldAdapterProps) => ReactElement | null;

// Adaptadores estrechos: el formulario solo depende de la superficie compartida
// que necesita y admite tanto exportación nombrada como exportación por defecto.
const buttonModule = ButtonModule as {
  Button?: ButtonComponent;
  default?: ButtonComponent;
};
const textFieldModule = TextFieldModule as {
  TextField?: TextFieldComponent;
  default?: TextFieldComponent;
};

const ButtonControl = (buttonModule.Button ??
  buttonModule.default) as ButtonComponent;
const TextFieldControl = (textFieldModule.TextField ??
  textFieldModule.default) as TextFieldComponent;

interface OrderItemDraftRow {
  readonly key: string;
  readonly productName: string;
  readonly quantity: string;
  readonly unitPrice: string;
}

let nextOrderItemRowKey = 0;

function createRowKey(): string {
  nextOrderItemRowKey += 1;
  return `order-item-row-${nextOrderItemRowKey}`;
}

function cloneItems(items: readonly OrderItem[]): OrderItem[] {
  return items.map((item) => ({ ...item }));
}

function areSameItems(
  firstItems: readonly OrderItem[],
  secondItems: readonly OrderItem[],
): boolean {
  if (firstItems.length !== secondItems.length) {
    return false;
  }

  return firstItems.every((firstItem, index) => {
    const secondItem = secondItems[index];

    return (
      firstItem.productName === secondItem.productName &&
      firstItem.quantity === secondItem.quantity &&
      firstItem.unitPrice === secondItem.unitPrice
    );
  });
}

function parseNumericDraft(value: string): number {
  const normalizedValue = value.trim().replace(',', '.');

  if (normalizedValue.length === 0) {
    return 0;
  }

  const parsedValue = Number(normalizedValue);
  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

function formatDraftNumber(value: number): string {
  return Number.isFinite(value) ? String(value) : '';
}

function createDraftRow(item?: OrderItem): OrderItemDraftRow {
  return {
    key: createRowKey(),
    productName: item?.productName ?? '',
    quantity: item === undefined ? '1' : formatDraftNumber(item.quantity),
    unitPrice: item === undefined ? '0' : formatDraftNumber(item.unitPrice),
  };
}

function toOrderItem(row: OrderItemDraftRow): OrderItem {
  return {
    productName: row.productName,
    quantity: parseNumericDraft(row.quantity),
    unitPrice: parseNumericDraft(row.unitPrice),
  };
}

function readTextFieldValue(rawValue: unknown): string {
  if (typeof rawValue === 'string') {
    return rawValue;
  }

  if (typeof rawValue === 'number' && Number.isFinite(rawValue)) {
    return String(rawValue);
  }

  if (typeof rawValue !== 'object' || rawValue === null) {
    return '';
  }

  if (!('target' in rawValue)) {
    return '';
  }

  const target = (rawValue as { target: unknown }).target;

  if (typeof target !== 'object' || target === null || !('value' in target)) {
    return '';
  }

  const targetValue = (target as { value: unknown }).value;

  if (typeof targetValue === 'string') {
    return targetValue;
  }

  return typeof targetValue === 'number' && Number.isFinite(targetValue)
    ? String(targetValue)
    : '';
}

/**
 * Campos controlados compartidos por los formularios de creación y edición.
 * Mantiene borradores de texto para permitir escritura numérica natural y
 * emite siempre OrderItem completos hacia el formulario dueño del estado.
 */
export function OrderFormFields({
  customerName,
  onCustomerNameChange,
  items,
  onItemsChange,
  errors,
  disabled = false,
  idPrefix,
  minItems = 0,
  maxItems = 50,
  currency = DEFAULT_CURRENCY,
  locale = DEFAULT_LOCALE,
  showTotals = true,
  addItemLabel = 'Agregar producto',
}: OrderFormFieldsProps): ReactElement {
  const generatedId = useId();
  const fieldIdPrefix = idPrefix ?? `order-fields-${generatedId}`;
  const [rows, setRows] = useState<OrderItemDraftRow[]>(() =>
    items.map((item) => createDraftRow(item)),
  );
  const lastEmittedItemsRef = useRef<OrderItem[]>(cloneItems(items));

  useEffect(() => {
    if (areSameItems(items, lastEmittedItemsRef.current)) {
      return;
    }

    lastEmittedItemsRef.current = cloneItems(items);
    setRows(items.map((item) => createDraftRow(item)));
  }, [items]);

  const parsedItems = useMemo(() => rows.map(toOrderItem), [rows]);

  const summary = useMemo(
    () => ({
      lineCount: parsedItems.length,
      unitCount: parsedItems.reduce(
        (totalUnits, item) => totalUnits + item.quantity,
        0,
      ),
      totalAmount: parsedItems.reduce(
        (totalAmount, item) =>
          totalAmount + item.quantity * item.unitPrice,
        0,
      ),
    }),
    [parsedItems],
  );

  function commitRows(nextRows: readonly OrderItemDraftRow[]): void {
    const nextItems = nextRows.map(toOrderItem);

    setRows([...nextRows]);
    lastEmittedItemsRef.current = cloneItems(nextItems);
    onItemsChange(nextItems);
  }

  function updateRow(
    rowIndex: number,
    patch: Partial<Omit<OrderItemDraftRow, 'key'>>,
  ): void {
    commitRows(
      rows.map((row, currentIndex) =>
        currentIndex === rowIndex ? { ...row, ...patch } : row,
      ),
    );
  }

  function handleAddItem(): void {
    if (disabled || rows.length >= maxItems) {
      return;
    }

    commitRows([...rows, createDraftRow()]);
  }

  function handleRemoveItem(rowIndex: number): void {
    if (disabled || rows.length <= minItems) {
      return;
    }

    commitRows(rows.filter((_, currentIndex) => currentIndex !== rowIndex));
  }

  return (
    <div className="order-form-fields">
      <div className="order-form-fields__customer">
        <TextFieldControl
          id={`${fieldIdPrefix}-customer-name`}
          name="customerName"
          label="Nombre del cliente"
          value={customerName}
          placeholder="Ej. Ana Torres"
          autoComplete="name"
          required
          disabled={disabled}
          error={errors?.customerName}
          errorMessage={errors?.customerName}
          onChange={(rawValue) =>
            onCustomerNameChange(readTextFieldValue(rawValue))
          }
          onValueChange={onCustomerNameChange}
        />
      </div>

      <fieldset
        className="order-form-fields__items"
        disabled={disabled}
        aria-describedby={`${fieldIdPrefix}-items-help`}
      >
        <legend>Productos de la orden</legend>
        <p id={`${fieldIdPrefix}-items-help`} className="order-form-fields__help">
          Agrega cada producto con su cantidad y precio unitario. El total se
          calcula con las líneas vigentes.
        </p>

        {rows.length === 0 ? (
          <p className="order-form-fields__empty" role="status">
            Todavía no hay productos. Usa “{addItemLabel}” para crear la primera
            línea.
          </p>
        ) : (
          <ol className="order-form-fields__list">
            {rows.map((row, rowIndex) => {
              const rowErrors = errors?.items?.[rowIndex];
              const parsedItem = parsedItems[rowIndex];
              const lineSubtotal =
                parsedItem.quantity * parsedItem.unitPrice;
              const productFieldId = `${fieldIdPrefix}-item-${rowIndex}-product`;
              const quantityFieldId = `${fieldIdPrefix}-item-${rowIndex}-quantity`;
              const priceFieldId = `${fieldIdPrefix}-item-${rowIndex}-price`;

              return (
                <li
                  className="order-form-fields__row"
                  key={row.key}
                  aria-label={`Línea ${rowIndex + 1}`}
                >
                  <div className="order-form-fields__row-header">
                    <h4 className="order-form-fields__row-title">
                      Línea {rowIndex + 1}
                    </h4>
                    <ButtonControl
                      type="button"
                      variant="ghost"
                      className="order-form-fields__remove"
                      disabled={disabled || rows.length <= minItems}
                      onClick={() => handleRemoveItem(rowIndex)}
                      aria-label={`Quitar línea ${rowIndex + 1}`}
                    >
                      Quitar
                    </ButtonControl>
                  </div>

                  <div className="order-form-fields__row-grid">
                    <TextFieldControl
                      id={productFieldId}
                      name={`items[${rowIndex}].productName`}
                      label="Producto"
                      value={row.productName}
                      placeholder="Ej. Café molido"
                      required
                      disabled={disabled}
                      error={rowErrors?.productName}
                      errorMessage={rowErrors?.productName}
                      onChange={(rawValue) =>
                        updateRow(rowIndex, {
                          productName: readTextFieldValue(rawValue),
                        })
                      }
                      onValueChange={(value) =>
                        updateRow(rowIndex, { productName: value })
                      }
                    />

                    <TextFieldControl
                      id={quantityFieldId}
                      name={`items[${rowIndex}].quantity`}
                      label="Cantidad"
                      value={row.quantity}
                      type="number"
                      inputMode="numeric"
                      min={1}
                      step={1}
                      required
                      disabled={disabled}
                      error={rowErrors?.quantity}
                      errorMessage={rowErrors?.quantity}
                      onChange={(rawValue) =>
                        updateRow(rowIndex, {
                          quantity: readTextFieldValue(rawValue),
                        })
                      }
                      onValueChange={(value) =>
                        updateRow(rowIndex, { quantity: value })
                      }
                    />

                    <TextFieldControl
                      id={priceFieldId}
                      name={`items[${rowIndex}].unitPrice`}
                      label="Precio unitario"
                      value={row.unitPrice}
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="any"
                      required
                      disabled={disabled}
                      error={rowErrors?.unitPrice}
                      errorMessage={rowErrors?.unitPrice}
                      onChange={(rawValue) =>
                        updateRow(rowIndex, {
                          unitPrice: readTextFieldValue(rawValue),
                        })
                      }
                      onValueChange={(value) =>
                        updateRow(rowIndex, { unitPrice: value })
                      }
                    />
                  </div>

                  <p
                    className="order-form-fields__subtotal"
                    aria-live="polite"
                  >
                    Subtotal:{' '}
                    <strong>
                      {formatCurrency(lineSubtotal, { currency, locale })}
                    </strong>
                  </p>
                </li>
              );
            })}
          </ol>
        )}

        <div className="order-form-fields__actions">
          <ButtonControl
            type="button"
            variant="secondary"
            disabled={disabled || rows.length >= maxItems}
            onClick={handleAddItem}
          >
            {addItemLabel}
          </ButtonControl>
          {rows.length >= maxItems ? (
            <span className="order-form-fields__limit" role="status">
              Se alcanzó el máximo de {maxItems} líneas.
            </span>
          ) : null}
        </div>
      </fieldset>

      {showTotals ? (
        <dl className="order-form-fields__summary" aria-live="polite">
          <div className="order-form-fields__summary-row">
            <dt>Líneas</dt>
            <dd>{summary.lineCount}</dd>
          </div>
          <div className="order-form-fields__summary-row">
            <dt>Unidades</dt>
            <dd>{summary.unitCount}</dd>
          </div>
          <div className="order-form-fields__summary-row order-form-fields__summary-row--total">
            <dt>Total estimado</dt>
            <dd>{formatCurrency(summary.totalAmount, { currency, locale })}</dd>
          </div>
        </dl>
      ) : null}
    </div>
  );
}

export default OrderFormFields;