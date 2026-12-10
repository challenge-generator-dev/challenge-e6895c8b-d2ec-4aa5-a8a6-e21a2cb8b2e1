const DEFAULT_API_BASE_URL = 'http://localhost:3000';

export interface ApiConfig {
  readonly baseUrl: string;
  readonly defaultBaseUrl: string;
}

function normalizeBaseUrl(value: string): string {
  const trimmedValue = value.trim();

  if (trimmedValue.length === 0) {
    return DEFAULT_API_BASE_URL;
  }

  return trimmedValue.replace(/\/+$/, '');
}

function readConfiguredBaseUrl(): string {
  const configuredValue: unknown = import.meta.env.VITE_API_BASE_URL;

  if (typeof configuredValue !== 'string') {
    return DEFAULT_API_BASE_URL;
  }

  return normalizeBaseUrl(configuredValue);
}

// La URL se resuelve en build time y únicamente contiene configuración pública del navegador.
export const API_BASE_URL = readConfiguredBaseUrl();

export const apiConfig: ApiConfig = Object.freeze({
  baseUrl: API_BASE_URL,
  defaultBaseUrl: DEFAULT_API_BASE_URL,
});

export function buildApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

export function buildLocalApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${DEFAULT_API_BASE_URL}${normalizedPath}`;
}

export { DEFAULT_API_BASE_URL };
export default apiConfig;