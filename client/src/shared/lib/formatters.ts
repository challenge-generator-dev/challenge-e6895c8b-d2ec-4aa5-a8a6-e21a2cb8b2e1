export const DEFAULT_LOCALE = 'es-ES';
export const DEFAULT_CURRENCY = 'EUR';
export const EMPTY_VALUE_PLACEHOLDER = '—';

export interface CurrencyFormatOptions {
  readonly locale?: string;
  readonly currency?: string;
  readonly minimumFractionDigits?: number;
  readonly maximumFractionDigits?: number;
  readonly fallback?: string;
}

export interface NumberFormatOptions {
  readonly locale?: string;
  readonly minimumFractionDigits?: number;
  readonly maximumFractionDigits?: number;
  readonly fallback?: string;
}

export interface DateFormatOptions {
  readonly locale?: string;
  readonly timeZone?: string;
  readonly dateStyle?: 'full' | 'long' | 'medium' | 'short';
  readonly fallback?: string;
}

export interface DateTimeFormatOptions extends DateFormatOptions {
  readonly timeStyle?: 'full' | 'long' | 'medium' | 'short';
}

type DateInput = string | number | Date;

export function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Convierte importes del contrato HTTP a una representación monetaria legible.
 * Los valores no finitos nunca se muestran como NaN o Infinity en la interfaz.
 */
export function formatCurrency(
  amount: number,
  options: CurrencyFormatOptions = {},
): string {
  const {
    locale = DEFAULT_LOCALE,
    currency = DEFAULT_CURRENCY,
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
    fallback = EMPTY_VALUE_PLACEHOLDER,
  } = options;

  if (!isFiniteNumber(amount)) {
    return fallback;
  }

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits,
      maximumFractionDigits,
    }).format(amount);
  } catch {
    return `${amount.toFixed(maximumFractionDigits)} ${currency}`;
  }
}

export function formatNumber(
  value: number,
  options: NumberFormatOptions = {},
): string {
  const {
    locale = DEFAULT_LOCALE,
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
    fallback = EMPTY_VALUE_PLACEHOLDER,
  } = options;

  if (!isFiniteNumber(value)) {
    return fallback;
  }

  try {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits,
      maximumFractionDigits,
    }).format(value);
  } catch {
    return String(value);
  }
}

export function formatQuantity(
  quantity: number,
  locale: string = DEFAULT_LOCALE,
): string {
  return formatNumber(quantity, {
    locale,
    minimumFractionDigits: 0,
    maximumFractionDigits: Number.isInteger(quantity) ? 0 : 2,
  });
}

export function formatUnitPrice(
  unitPrice: number,
  options: CurrencyFormatOptions = {},
): string {
  return formatCurrency(unitPrice, options);
}

/**
 * Normaliza fechas ISO, timestamps y objetos Date. Una fecha calendario sin
 * hora se construye en zona local para evitar el desfase de un día que produce
 * interpretar "YYYY-MM-DD" como UTC.
 */
export function toDate(value: DateInput): Date | null {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : new Date(value.getTime());
  }

  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      return null;
    }

    const dateFromTimestamp = new Date(value);
    return Number.isNaN(dateFromTimestamp.getTime()) ? null : dateFromTimestamp;
  }

  const normalizedValue = value.trim();

  if (normalizedValue.length === 0) {
    return null;
  }

  const calendarDateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(normalizedValue);

  if (calendarDateMatch !== null) {
    const year = Number(calendarDateMatch[1]);
    const month = Number(calendarDateMatch[2]);
    const day = Number(calendarDateMatch[3]);
    const localDate = new Date(year, month - 1, day);

    if (
      localDate.getFullYear() !== year ||
      localDate.getMonth() !== month - 1 ||
      localDate.getDate() !== day
    ) {
      return null;
    }

    return localDate;
  }

  const parsedDate = new Date(normalizedValue);
  return Number.isNaN(parsedDate.getTime()) ? null : parsedDate;
}

export function formatDate(
  value: DateInput,
  options: DateFormatOptions = {},
): string {
  const {
    locale = DEFAULT_LOCALE,
    timeZone,
    dateStyle = 'medium',
    fallback = 'Fecha no disponible',
  } = options;
  const date = toDate(value);

  if (date === null) {
    return fallback;
  }

  try {
    return new Intl.DateTimeFormat(locale, {
      dateStyle,
      ...(timeZone !== undefined ? { timeZone } : {}),
    }).format(date);
  } catch {
    return fallback;
  }
}

export function formatDateTime(
  value: DateInput,
  options: DateTimeFormatOptions = {},
): string {
  const {
    locale = DEFAULT_LOCALE,
    timeZone,
    dateStyle = 'medium',
    timeStyle = 'short',
    fallback = 'Fecha no disponible',
  } = options;
  const date = toDate(value);

  if (date === null) {
    return fallback;
  }

  try {
    return new Intl.DateTimeFormat(locale, {
      dateStyle,
      timeStyle,
      ...(timeZone !== undefined ? { timeZone } : {}),
    }).format(date);
  } catch {
    return fallback;
  }
}