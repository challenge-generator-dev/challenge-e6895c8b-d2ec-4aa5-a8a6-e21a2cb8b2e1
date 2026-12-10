import { buildApiUrl } from '../config/api-config';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface JsonRequestOptions<TBody = unknown> {
  readonly headers?: HeadersInit;
  readonly signal?: AbortSignal;
  readonly body?: TBody;
}

export interface HttpRequestOptions<TBody = unknown> extends JsonRequestOptions<TBody> {
  readonly method?: HttpMethod;
}

export interface SerializedHttpError {
  readonly name: string;
  readonly message: string;
  readonly status: number;
  readonly statusText: string;
  readonly method: HttpMethod;
  readonly url: string;
  readonly body: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isAbortError(error: unknown): boolean {
  if (typeof DOMException !== 'undefined' && error instanceof DOMException) {
    return error.name === 'AbortError';
  }

  return error instanceof Error && error.name === 'AbortError';
}

function extractErrorMessage(body: unknown): string | undefined {
  if (typeof body === 'string') {
    const trimmedBody = body.trim();
    return trimmedBody.length > 0 ? trimmedBody : undefined;
  }

  if (!isRecord(body)) {
    return undefined;
  }

  for (const key of ['message', 'error', 'detail', 'title']) {
    const candidate = body[key];

    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      return candidate.trim();
    }

    if (Array.isArray(candidate)) {
      const messages = candidate.filter(
        (item): item is string => typeof item === 'string' && item.trim().length > 0,
      );

      if (messages.length > 0) {
        return messages.join('. ');
      }
    }
  }

  return undefined;
}

function fallbackHttpMessage(status: number): string {
  if (status === 400) {
    return 'La solicitud contiene datos inválidos.';
  }

  if (status === 401 || status === 403) {
    return 'No tienes autorización para realizar esta operación.';
  }

  if (status === 404) {
    return 'El recurso solicitado no existe.';
  }

  if (status === 409) {
    return 'La operación entra en conflicto con el estado actual del recurso.';
  }

  if (status === 422) {
    return 'Los datos enviados no cumplen las reglas de validación.';
  }

  if (status >= 500) {
    return 'El servidor no pudo completar la operación.';
  }

  return 'La petición HTTP no pudo completarse.';
}

async function readResponseBody(response: Response): Promise<unknown> {
  if (response.status === 204 || response.status === 205) {
    return undefined;
  }

  const rawBody = await response.text();

  if (rawBody.length === 0) {
    return undefined;
  }

  const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
  const looksLikeJson = rawBody.startsWith('{') || rawBody.startsWith('[');
  const isJson = contentType.includes('application/json') || contentType.includes('+json');

  if (isJson || looksLikeJson) {
    try {
      return JSON.parse(rawBody) as unknown;
    } catch {
      return rawBody;
    }
  }

  return rawBody;
}

export class HttpJsonError extends Error {
  readonly status: number;
  readonly statusText: string;
  readonly method: HttpMethod;
  readonly url: string;
  readonly body: unknown;

  constructor(
    message: string,
    status: number,
    statusText: string,
    method: HttpMethod,
    url: string,
    body: unknown,
  ) {
    super(message);
    this.name = 'HttpJsonError';
    this.status = status;
    this.statusText = statusText;
    this.method = method;
    this.url = url;
    this.body = body;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  static async fromResponse(
    response: Response,
    method: HttpMethod,
    url: string,
  ): Promise<HttpJsonError> {
    const body = await readResponseBody(response);
    const message = extractErrorMessage(body) ?? fallbackHttpMessage(response.status);

    return new HttpJsonError(
      message,
      response.status,
      response.statusText,
      method,
      url,
      body,
    );
  }

  get isClientError(): boolean {
    return this.status >= 400 && this.status < 500;
  }

  get isServerError(): boolean {
    return this.status >= 500;
  }

  toJSON(): SerializedHttpError {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      statusText: this.statusText,
      method: this.method,
      url: this.url,
      body: this.body,
    };
  }
}

export class HttpNetworkError extends Error {
  readonly method: HttpMethod;
  readonly url: string;
  readonly cause: unknown;

  constructor(message: string, method: HttpMethod, url: string, cause: unknown) {
    super(message);
    this.name = 'HttpNetworkError';
    this.method = method;
    this.url = url;
    this.cause = cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export function isHttpJsonError(error: unknown): error is HttpJsonError {
  return error instanceof HttpJsonError;
}

export function isHttpNetworkError(error: unknown): error is HttpNetworkError {
  return error instanceof HttpNetworkError;
}

export class HttpJsonClient {
  private readonly fetcher: typeof fetch;

  constructor(fetcher?: typeof fetch) {
    this.fetcher = fetcher ?? ((input, init) => globalThis.fetch(input, init));
  }

  async request<TResponse, TBody = unknown>(
    path: string,
    options: HttpRequestOptions<TBody> = {},
  ): Promise<TResponse> {
    const method = options.method ?? 'GET';
    const url = buildApiUrl(path);
    const headers = new Headers(options.headers);
    headers.set('Accept', 'application/json');

    const requestInit: RequestInit = {
      method,
      headers,
      signal: options.signal,
    };

    if (options.body !== undefined) {
      headers.set('Content-Type', 'application/json');
      requestInit.body = JSON.stringify(options.body);
    }

    let response: Response;

    try {
      response = await this.fetcher(url, requestInit);
    } catch (error: unknown) {
      if (isAbortError(error)) {
        throw error;
      }

      const networkMessage =
        error instanceof Error && error.message.length > 0
          ? `No fue posible conectar con ${url}: ${error.message}`
          : `No fue posible conectar con ${url}.`;

      throw new HttpNetworkError(networkMessage, method, url, error);
    }

    if (!response.ok) {
      throw await HttpJsonError.fromResponse(response, method, url);
    }

    return (await readResponseBody(response)) as TResponse;
  }

  get<TResponse>(
    path: string,
    options: Omit<JsonRequestOptions<never>, 'body'> = {},
  ): Promise<TResponse> {
    return this.request<TResponse, never>(path, { ...options, method: 'GET' });
  }

  post<TResponse, TBody>(
    path: string,
    body: TBody,
    options: Omit<JsonRequestOptions<TBody>, 'body'> = {},
  ): Promise<TResponse> {
    return this.request<TResponse, TBody>(path, { ...options, method: 'POST', body });
  }

  put<TResponse, TBody>(
    path: string,
    body: TBody,
    options: Omit<JsonRequestOptions<TBody>, 'body'> = {},
  ): Promise<TResponse> {
    return this.request<TResponse, TBody>(path, { ...options, method: 'PUT', body });
  }

  patch<TResponse, TBody>(
    path: string,
    body: TBody,
    options: Omit<JsonRequestOptions<TBody>, 'body'> = {},
  ): Promise<TResponse> {
    return this.request<TResponse, TBody>(path, { ...options, method: 'PATCH', body });
  }

  delete<TResponse = void>(
    path: string,
    options: Omit<JsonRequestOptions<never>, 'body'> = {},
  ): Promise<TResponse> {
    return this.request<TResponse, never>(path, { ...options, method: 'DELETE' });
  }
}

export const httpJsonClient = new HttpJsonClient();
export const httpClient = httpJsonClient;

export function requestJson<TResponse, TBody = unknown>(
  path: string,
  options: HttpRequestOptions<TBody> = {},
): Promise<TResponse> {
  return httpJsonClient.request<TResponse, TBody>(path, options);
}

export const request = requestJson;

export { HttpJsonClient as HttpClient, HttpJsonError as HttpError };
export { HttpJsonError as HttpClientError };
export default httpJsonClient;