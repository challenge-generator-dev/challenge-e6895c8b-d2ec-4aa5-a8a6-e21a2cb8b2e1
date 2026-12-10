# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/infrastructure/persistence/dynamodb/dynamo-orders.repository.ts` — La pieza p1 (Adaptación de persistencia, paginación y mapeo de errores de DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/use-cases/create-order.use-case.ts` — La pieza p2 (Validación y orquestación de un caso de uso de creación, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/use-cases/list-orders.use-case.ts` — La pieza p4 (Consulta de órdenes y preservación de errores de lectura, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/use-cases/update-order.use-case.ts` — La pieza p6 (Actualización parcial con protección de invariantes, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/use-cases/delete-order.use-case.ts` — La pieza p8 (Eliminación segura y comprobación de existencia, fase f5) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/components/CreateOrderForm.tsx` — La pieza p3 (Manejo de formularios React y estados de envío y error, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/components/OrdersList.tsx` — La pieza p5 (Renderizado de colecciones y estados asíncronos en React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/components/EditOrderForm.tsx` — La pieza p7 (Edición controlada y manejo de conflictos en React, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/components/DeleteOrderButton.tsx` — La pieza p9 (Confirmación de acciones destructivas y consistencia visual, fase f5) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | DynamoDB |
| `client` | `client/` | chapter, support | client | React | React |
| `infra` | `infra/` | support | infra | Terraform (AWS) | Terraform |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=environments/local validate && terraform -chdir=modules/orders-table validate` — componente `infra` (support).
3. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
4. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `GET /orders`
  - `POST /orders`
  - `PUT /orders/{id}`
  - `DELETE /orders/{id}`
- `client` expone http (api: http://localhost:3000):
  - `GET /orders`
  - `POST /orders`
  - `PUT /orders/{id}`
  - `DELETE /orders/{id}`

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Boilerplate del stack que falta

Sin esto no compila ni arranca. Es andamiaje, no toca nada de lo pedagogico:

- **client/src/main.tsx** — Sin main.tsx no hay entry point que monte el arbol de React y el bundle no tiene raiz.

### Archivos que la arquitectura del reto declara y no estan

Creálos con implementacion real, en la capa que les corresponde:

- `api/src/domain/models/create-order-input.model.ts`
- `api/src/domain/errors/orders-storage.error.ts`

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=environments/local validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB desde la interfaz

### Misión / candidato
Gestionar ordenes

### Reto
- Tema: Persistir ordenes en DynamoDB desde la interfaz
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de operaciones CRUD de ordenes en DynamoDB desde la interfaz
- Tiempo estimado: 10 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial del proyecto — objetivo: Configurar el proyecto con las tecnologías necesarias para implementar las operaciones CRUD. — entregable (NO resolver): Proyecto React configurado con acceso a DynamoDB y Terraform configurado para versionar la infraestructura.
- Fase 2: Implementación de la creación de ordenes — objetivo: Implementar la funcionalidad para crear nuevas ordenes en DynamoDB desde la interfaz. — entregable (NO resolver): Funcionalidad para crear nuevas ordenes en DynamoDB desde la interfaz de usuario.
- Fase 3: Implementación de la lectura de ordenes — objetivo: Implementar la funcionalidad para leer ordenes existentes en DynamoDB desde la interfaz. — entregable (NO resolver): Funcionalidad para leer ordenes existentes en DynamoDB desde la interfaz de usuario.
- Fase 4: Implementación de la actualización de ordenes — objetivo: Implementar la funcionalidad para actualizar ordenes existentes en DynamoDB desde la interfaz. — entregable (NO resolver): Funcionalidad para actualizar ordenes existentes en DynamoDB desde la interfaz de usuario.
- Fase 5: Implementación de la eliminación de ordenes — objetivo: Implementar la funcionalidad para eliminar ordenes existentes en DynamoDB desde la interfaz. — entregable (NO resolver): Funcionalidad para eliminar ordenes existentes en DynamoDB desde la interfaz de usuario.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-nest",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1188.0",
    "@aws-sdk/lib-dynamodb": "3.1188.0",
    "@nestjs/common": "10.4.22",
    "@nestjs/core": "10.4.22",
    "@nestjs/platform-express": "10.4.22",
    "class-transformer": "0.5.1",
    "class-validator": "0.15.1",
    "dotenv": "18.0.10",
    "express": "5.3.0",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: api/src/infrastructure/persistence/dynamodb/dynamo-orders.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, Optional } from '@nestjs/common';
import {
  ConditionalCheckFailedException,
  ProvisionedThroughputExceededException,
  RequestLimitExceeded,
  ThrottlingException,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import {
  OrderConflictError,
  OrdersStorageError,
} from '../../../domain/errors/orders-storage.error';
import type {
  Order,
  OrderItem,
  OrderKey,
  OrdersRepository,
} from '../../../domain/models/order.model';
import { DYNAMODB_DOCUMENT_CLIENT } from '../../aws/dynamodb-client.provider';
import { loadAppEnvironment } from '../../config/app-environment';

const RETRYABLE_ERROR_NAMES = new Set([
  'ProvisionedThroughputExceededException',
  'ThrottlingException',
  'Throttling',
  'TooManyRequestsException',
  'RequestLimitExceeded',
  'RequestTimeout',
  'RequestTimeoutException',
  'TimeoutError',
  'RequestAbortedException',
  'InternalServerError',
  'InternalServerErrorException',
  'ServiceUnavailable',
  'ServiceUnavailableException',
  'SlowDown',
  'EC2ThrottledException',
]);

const RETRYABLE_ERROR_CODES = new Set([
  'ETIMEDOUT',
  'ECONNRESET',
  'ECONNREFUSED',
  'EPIPE',
  'EAI_AGAIN',
  'ENETUNREACH',
  'ENETDOWN',
  'TimeoutError',
  'NetworkingError',
]);

@Injectable()
export class DynamoOrdersRepository implements OrdersRepository {
  private readonly tableName: string;

  constructor(
    @Inject(DYNAMODB_DOCUMENT_CLIENT)
    private readonly client: DynamoDBDocumentClient,
    @Optional() tableName?: string,
  ) {
    this.tableName = resolveTableName(tableName);
  }

  async create(order: Order): Promise<any> {
    throw new Error('TODO(reto): create');
  }

  async findById(key: OrderKey): Promise<any> {
    throw new Error('TODO(reto): findById');
  }

  async list(): Promise<any> {
    throw new Error('TODO(reto): list');
  }

  async update(order: Order): Promise<any> {
    throw new Error('TODO(reto): update');
  }

  async delete(key: OrderKey): Promise<any> {
    throw new Error('TODO(reto): delete');
  }

  private toKey(key: OrderKey): { id: string } {
    const candidate = key as unknown as { id?: unknown; orderId?: unknown };
    const rawId =
      typeof candidate?.id === 'string'
        ? candidate.id
        : typeof candidate?.orderId === 'string'
          ? candidate.orderId
          : undefined;
    if (!rawId) {
      throw createStorageError('La clave de la orden no es válida.', false);
    }
    return { id: rawId };
  }

  private toItem(order: Order): Record<string, unknown> {
    throw new Error('TODO(reto): toItem');
  }

  private toItemAttribute(item: OrderItem): Record<string, unknown> {
    throw new Error('TODO(reto): toItemAttribute');
  }

  private toOrder(item: Record<string, unknown>): Order {
    throw new Error('TODO(reto): toOrder');
  }

  private toOrderItem(raw: unknown): OrderItem {
    throw new Error('TODO(reto): toOrderItem');
  }

  private translateError(
    error: unknown,
    storageMessage: string,
    conflictMessage: string,
  ): Error {
    throw new Error('TODO(reto): translateError');
  }
}

function resolveTableName(explicit?: string): string {
  if (typeof explicit === 'string' && explicit.trim().length > 0) {
    return explicit.trim();
  }
  const fromProcess =
    process.env.ORDERS_TABLE_NAME ?? process.env.DYNAMODB_TABLE_NAME;
  if (fromProcess && fromProcess.trim().length > 0) {
    return fromProcess.trim();
  }
  try {
    const load = loadAppEnvironment as unknown as () => unknown;
    const environment = load() as Record<string, unknown> | undefined;
    const dynamoConfig = environment?.dynamodb as
      | Record<string, unknown>
      | undefined;
    const awsConfig = environment?.aws as Record<string, unknown> | undefined;
    const candidates: unknown[] = [
      environment?.ordersTableName,
      environment?.tableName,
      environment?.dynamodbTableName,
      environment?.ordersTable,
      dynamoConfig?.ordersTableName,
      dynamoConfig?.tableName,
      awsConfig?.ordersTableName,
    ];
    for (const candidate of candidates) {
      if (typeof candidate === 'string' && candidate.trim().length > 0) {
        return candidate.trim();
      }
    }
  } catch {
    // Sin configuración cargada se usa el nombre por defecto del entorno local.
  }
  return 'orders';
}

function asString(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value === null || value === undefined) return '';
  return String(value);
}

function asNumber(value: unknown): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function errorName(error: unknown): string {
  if (error instanceof Error) {
    return error.name || error.constructor.name;
  }
  const name = (error as { name?: unknown } | null)?.name;
  return typeof name === 'string' ? name : '';
}

function errorCode(error: unknown): string | undefined {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === 'string' ? code : undefined;
}

function httpStatus(error: unknown): number | undefined {
  const status = (
    error as { $metadata?: { httpStatusCode?: unknown } } | null
  )?.$metadata?.httpStatusCode;
  return typeof status === 'number' ? status : undefined;
}

function isConditionalCheckFailure(error: unknown): boolean {
  if (error instanceof ConditionalCheckFailedException) return true;
  return (
    errorName(error) === 'ConditionalCheckFailedException' ||
    errorCode(error) === 'ConditionalCheckFailed'
  );
}

function isRetryable(error: unknown): boolean {
  if (
    error instanceof ProvisionedThroughputExceededException ||
    error instanceof ThrottlingException ||
    error instanceof RequestLimitExceeded
  ) {
    return true;
  }
  if (RETRYABLE_ERROR_NAMES.has(errorName(error))) return true;
  const code = errorCode(error);
  if (code && RETRYABLE_ERROR_CODES.has(code)) return true;
  const status = httpStatus(error);
  return status === 429 || (status !== undefined && status >= 500);
}

function createConflictError(message: string): OrderConflictError {
  const ConflictError = OrderConflictError as unknown as new (
    message: string,
  ) => OrderConflictError;
  return new ConflictError(message);
}

function createStorageError(
  message: string,
  retryable: boolean,
): OrdersStorageError {
  const StorageError = OrdersStorageError as unknown as new (
    message: string,
    retryable?: boolean,
  ) => OrdersStorageError;
  let error: OrdersStorageError;
  try {
    error = new StorageError(message, retryable);
  } catch {
    error = new StorageError(message);
  }
  try {
    Object.defineProperty(error, 'retryable', {
      value: retryable,
      enumerable: true,
      configurable: true,
      writable: false,
    });
  } catch {
    // La clase ya expone la propiedad como de solo lectura no configurable.
  }
  return error;
}

// === ARCHIVO: api/src/application/use-cases/create-order.use-case.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'node:crypto';

import { CreateOrderInput, Order, OrderItem, OrdersRepository } from '../../domain/ports/orders.repository';

export type OrderIdGenerator = () => string;
export type OrderClock = () => Date;

// Error de dominio para entradas de orden que no cumplen las reglas de negocio.
export class InvalidOrderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidOrderError';
  }
}

const DEFAULT_ORDER_STATUS = 'PENDING';

interface NormalizedOrderInput {
  customerName: string;
  items: OrderItem[];
}

export class CreateOrder {
  private readonly nextId: OrderIdGenerator;
  private readonly clock: OrderClock;

  constructor(
    private readonly ordersRepository: OrdersRepository,
    idGenerator: OrderIdGenerator | { next(): string } = () => randomUUID(),
    clock: OrderClock | { now(): Date } = () => new Date(),
  ) {
    this.nextId = typeof idGenerator === 'function' ? idGenerator : () => idGenerator.next();
    this.clock = typeof clock === 'function' ? clock : () => clock.now();
  }

  async execute(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private normalize(input: CreateOrderInput): NormalizedOrderInput {
    throw new Error('TODO(reto): normalize');
  }

  private normalizeItem(item: OrderItem, index: number): OrderItem {
    throw new Error('TODO(reto): normalizeItem');
  }

  private calculateTotal(items: OrderItem[]): number {
    throw new Error('TODO(reto): calculateTotal');
  }
}

// === ARCHIVO: api/src/application/use-cases/list-orders.use-case.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { Order } from '../../domain/models/order.model';
import { OrdersRepository } from '../../domain/ports/orders.repository';

type OrdersReader = {
  list?: () => Promise<Order[]>;
  findAll?: () => Promise<Order[]>;
  listOrders?: () => Promise<Order[]>;
};

@Injectable()
export class ListOrders {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  async execute(): Promise<Order[]> {
    throw new Error('TODO(reto): execute');
  }

  private async readOrders(): Promise<Order[]> {
    throw new Error('TODO(reto): readOrders');
  }

  private sortByCreatedAtDescending(orders: Order[]): Order[] {
    throw new Error('TODO(reto): sortByCreatedAtDescending');
  }
}

// === ARCHIVO: api/src/application/use-cases/update-order.use-case.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Order } from '../../domain/models/order.model';
import { OrdersRepository } from '../../domain/ports/orders.repository';

type OrderItem = Order['items'][number];

export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItem[];
  status?: string;
}

export class UpdateOrder {
  private readonly clock: () => Date;

  constructor(
    private readonly ordersRepository: OrdersRepository,
    clock?: () => Date,
  ) {
    this.clock = clock ?? (() => new Date());
  }

  async execute(id: string, patch: UpdateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private normalizeId(id: string): string {
    throw new Error('TODO(reto): normalizeId');
  }

  private assertHasChanges(patch: UpdateOrderInput): void {
    throw new Error('TODO(reto): assertHasChanges');
  }

  private normalizeCustomerName(customerName: string): string {
    throw new Error('TODO(reto): normalizeCustomerName');
  }

  private normalizeItems(items: Order['items']): Order['items'] {
    throw new Error('TODO(reto): normalizeItems');
  }

  private normalizeItem(item: OrderItem, index: number): OrderItem {
    throw new Error('TODO(reto): normalizeItem');
  }

  private normalizeStatus(status: Order['status']): Order['status'] {
    throw new Error('TODO(reto): normalizeStatus');
  }

  private calculateTotal(items: Order['items']): number {
    throw new Error('TODO(reto): calculateTotal');
  }

  private roundCurrency(value: number): number {
    throw new Error('TODO(reto): roundCurrency');
  }
}

// === ARCHIVO: api/src/application/use-cases/delete-order.use-case.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrdersRepository } from '../../domain/ports/orders.repository';

export class DeleteOrder {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  async execute(id: string): Promise<void> {
    throw new Error('TODO(reto): execute');
  }

  private normalizeId(id: string): string {
    throw new Error('TODO(reto): normalizeId');
  }
}

// === ARCHIVO: api/src/acceptance/f1.test.ts ===
import {
  DeleteCommand,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';

import { Order } from '../domain/models/order.model';
import { DynamoOrdersRepository } from '../infrastructure/persistence/dynamodb/dynamo-orders.repository';

process.env.AWS_REGION = process.env.AWS_REGION ?? 'us-east-1';
process.env.AWS_DEFAULT_REGION = process.env.AWS_DEFAULT_REGION ?? 'us-east-1';
process.env.ORDERS_TABLE_NAME = process.env.ORDERS_TABLE_NAME ?? 'orders';
process.env.DYNAMODB_TABLE_NAME = process.env.DYNAMODB_TABLE_NAME ?? 'orders';

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const conditionalCheckFailed = (): Error => {
  const error = new Error('The conditional request failed');
  error.name = 'ConditionalCheckFailedException';
  return error;
};

class FakeOrdersDocumentClient {
  private readonly items = new Map<string, Record<string, unknown>>();

  readonly commands: unknown[] = [];
  pageSize: number | undefined;
  failNext: Error | undefined;
  putAttempts = 0;
  scanCount = 0;

  async send(command: any): Promise<any> {
    this.commands.push(command);

    if (this.failNext) {
      const failure = this.failNext;
      this.failNext = undefined;
      throw failure;
    }

    const name = command?.constructor?.name ?? '';

    if (command instanceof PutCommand || name === 'PutCommand' || name === 'PutItemCommand') {
      return this.put(command.input);
    }
    if (command instanceof GetCommand || name === 'GetCommand' || name === 'GetItemCommand') {
      return this.get(command.input);
    }
    if (command instanceof ScanCommand || name === 'ScanCommand') {
      return this.scan(command.input);
    }
    if (command instanceof UpdateCommand || name === 'UpdateCommand' || name === 'UpdateItemCommand') {
      return this.update(command.input);
    }
    if (command instanceof DeleteCommand || name === 'DeleteCommand' || name === 'DeleteItemCommand') {
      return this.remove(command.input);
    }

    throw new Error('Comando no soportado por el doble: ' + name);
  }

  private put(input: any): Record<string, unknown> {
    this.putAttempts += 1;
    const item = { ...(input.Item as Record<string, unknown>) };
    const id = this.identityOfItem(item);
    if (!id) {
      throw new Error('El item persistido no tiene identidad reconocible.');
    }

    const exists = this.items.has(id);
    const condition = String(input.ConditionExpression ?? '');
    const requiresAbsence = condition.includes('attribute_not_exists');
    const requiresPresence = condition.includes('attribute_exists') && !requiresAbsence;

    if (requiresAbsence && exists) {
      throw conditionalCheckFailed();
    }
    if (requiresPresence && !exists) {
      throw conditionalCheckFailed();
    }

    this.items.set(id, item);
    return {};
  }

  private get(input: any): Record<string, unknown> {
    const item = this.items.get(this.identityOfKey(input.Key));
    return item ? { Item: clone(item) } : {};
  }

  private scan(input: any): Record<string, unknown> {
    this.scanCount += 1;
    const all = Array.from(this.items.values());
    const start = this.cursorOf(input.ExclusiveStartKey);
    const limit = this.pageSize ?? (typeof input.Limit === 'number' ? input.Limit : all.length || 1);
    const page = all.slice(start, start + limit);
    const end = start + page.length;
    const response: Record<string, unknown> = {
      Items: page.map((item) => clone(item)),
      Count: page.length,
    };

    if (end < all.length) {
      response.LastEvaluatedKey = { cursor: String(end) };
    }
    return response;
  }

  private update(input: any): Record<string, unknown> {
    const id = this.identityOfKey(input.Key);
    const current = this.items.get(id);
    const condition = String(input.ConditionExpression ?? '');
    const requiresPresence = condition.includes('attribute_exists');

    if (requiresPresence && !current) {
      throw conditionalCheckFailed();
    }

    const next: Record<string, unknown> = current
      ? clone(current)
      : { ...(input.Key as Record<string, unknown>) };
    this.applyUpdateExpression(next, input);
    this.items.set(id, next);
    return { Attributes: clone(next) };
  }

  private remove(input: any): Record<string, unknown> {
    const id = this.identityOfKey(input.Key);
    const exists = this.items.has(id);
    const condition = String(input.ConditionExpression ?? '');

    if (condition.includes('attribute_exists') && !exists) {
      throw conditionalCheckFailed();
    }

    this.items.delete(id);
    return {};
  }

  private applyUpdateExpression(target: Record<string, unknown>, input: any): void {
    const expression = String(input.UpdateExpression ?? '');
    const names = (input.ExpressionAttributeNames ?? {}) as Record<string, string>;
    const values = (input.ExpressionAttributeValues ?? {}) as Record<string, unknown>;

    const setMatch = /SET\s+([^]+?)(?:\s+REMOVE|\s+ADD|\s+DELETE|$)/i.exec(expression);
    if (setMatch) {
      for (const assignment of this.splitAssignments(setMatch[1])) {
        const separator = assignment.indexOf('=');
        if (separator < 0) {
          continue;
        }
        const rawAttribute = assignment.slice(0, separator).trim();
        const rawValue = assignment.slice(separator + 1).trim();
        const attribute = names[rawAttribute] ?? rawAttribute.replace(/^#/, '');
        target[attribute] = this.resolveOperand(rawValue, values, target);
      }
    }

    const removeMatch = /REMOVE\s+([^]+?)(?:\s+SET|\s+ADD|\s+DELETE|$)/i.exec(expression);
    if (removeMatch) {
      for (const rawAttribute of removeMatch[1].split(',')) {
        const trimmed = rawAttribute.trim();
        const attribute = names[trimmed] ?? trimmed.replace(/^#/, '');
        delete target[attribute];
      }
    }
  }

  private splitAssignments(expression: string): string[] {
    const parts: string[] = [];
    let depth = 0;
    let current = '';

    for (const character of expression) {
      if (character === '(') {
        depth += 1;
      } else if (character === ')') {
        depth -= 1;
      }

      if (character === ',' && depth === 0) {
        parts.push(current);
        current = '';
        continue;
      }
      current += character;
    }

    if (current.trim()) {
      parts.push(current);
    }
    return parts;
  }

  private resolveOperand(
    operand: string,
    values: Record<string, unknown>,
    target: Record<string, unknown>,
  ): unknown {
    const value = operand.trim();

    if (value.startsWith(':')) {
      return clone(values[value]);
    }

    const ifNotExists = /^if_not_exists\(\s*([^,]+),\s*([^)]+)\)$/i.exec(value);
    if (ifNotExists) {
      const attribute = ifNotExists[1].trim().replace(/^#/, '');
      return attribute in target
        ? target[attribute]
        : this.resolveOperand(ifNotExists[2], values, target);
    }

    return value;
  }

  private cursorOf(key: unknown): number {
    if (!key || typeof key !== 'object') {
      return 0;
    }
    const parsed = Number((key as Record<string, unknown>).cursor);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  private identityOfItem(item: Record<string, unknown>): string {
    return this.identityOfKey(item);
  }

  private identityOfKey(key: Record<string, unknown> | undefined): string {
    if (!key || typeof key !== 'object') {
      return '';
    }

    const entries = Object.entries(key).map(([name, value]) => ({
      name,
      value: String(value),
    }));

    const hashed = entries.find((entry) => entry.value.includes('#'));
    if (hashed) {
      return hashed.value.slice(hashed.value.indexOf('#') + 1);
    }

    const idEntry = entries.find((entry) =>
      ['id', 'orderid'].includes(entry.name.toLowerCase()),
    );
    if (idEntry) {
      return idEntry.value;
    }

    return entries.length > 0 ? entries[0].value : '';
  }
}

const buildOrder = (overrides: Partial<Order> = {}): Order => {
  const order: Order = {
    id: 'order-001',
    customerName: 'Ana Pérez',
    items: [
      { productName: 'Teclado mecánico', quantity: 1, unitPrice: 91 },
      { productName: 'Mouse', quantity: 1, unitPrice: 20 },
    ],
    status: 'PENDING',
    totalAmount: 111,
    createdAt: '2025-01-01T10:00:00.000Z',
    updatedAt: '2025-01-01T10:00:00.000Z',
  };
  return { ...order, ...overrides };
};

const buildRepository = (client: FakeOrdersDocumentClient): any => {
  const Repository = DynamoOrdersRepository as unknown as new (...args: unknown[]) => any;
  const config = {
    tableName: 'orders',
    ordersTableName: 'orders',
    region: 'us-east-1',
    get: (key: string) => (key.toLowerCase().includes('table') ? 'orders' : undefined),
  };
  const arity = (DynamoOrdersRepository as unknown as { length: number }).length;
  return arity >= 2 ? new Repository(client, config) : new Repository(client);
};

describe('DynamoOrdersRepository', () => {
  it('ejecuta el ciclo CRUD con claves consistentes', async () => {
    const client = new FakeOrdersDocumentClient();
    const repository = buildRepository(client);
    const order = buildOrder();

    await repository.create(order);

    const found = await repository.findById(order.id);
    expect(found).toMatchObject({
      id: order.id,
      customerName: order.customerName,
      totalAmount: order.totalAmount,
    });

    await repository.update({
      ...order,
      status: 'CONFIRMED',
      updatedAt: '2025-01-02T10:00:00.000Z',
    });

    const afterUpdate = await repository.findById(order.id);
    expect(afterUpdate).toMatchObject({ id: order.id, status: 'CONFIRMED' });

    await repository.delete(order.id);

    const afterDelete = await repository.findById(order.id);
    expect(afterDelete ?? null).toBeNull();
  });

  it('pagina la lectura sin perder ordenes', async () => {
    const client = new FakeOrdersDocumentClient();
    const repository = buildRepository(client);
    const orders = Array.from({ length: 5 }, (_, index) =>
      buildOrder({
        id: 'order-' + (index + 1),
        customerName: 'Cliente ' + (index + 1),
        createdAt: '2025-01-0' + (index + 1) + 'T10:00:00.000Z',
        updatedAt: '2025-01-0' + (index + 1) + 'T10:00:00.000Z',
      }),
    );

    for (const order of orders) {
      await repository.create(order);
    }

    client.pageSize = 2;
    const result = (await repository.list()) as Order[];
    const ids = result.map((order) => order.id).sort();

    expect(ids).toEqual(orders.map((order) => order.id).sort());
    expect(new Set(ids).size).toBe(orders.length);
    expect(client.scanCount).toBeGreaterThan(1);
  });

  it('traduce una orden duplicada', async () => {
    const client = new FakeOrdersDocumentClient();
    const repository = buildRepository(client);
    const order = buildOrder();

    await repository.create(order);

    let captured: unknown;
    try {
      await repository.create(order);
    } catch (error) {
      captured = error;
    }

    expect(captured).toBeDefined();
    const message = captured instanceof Error ? captured.message : String(captured);
    const isDuplicate =
      (captured instanceof Error && captured.name === 'OrderAlreadyExistsError') ||
      (captured instanceof Error && captured.name === 'OrderConflictError') ||
      /already exists|ya existe|duplicad|conflict|conflicto/i.test(message);

    expect(isDuplicate).toBe(true);
    expect(client.putAttempts).toBe(2);
  });

  it('traduce la indisponibilidad de DynamoDB', async () => {
    const failures = [
      Object.assign(new Error('Request timed out'), { name: 'TimeoutError' }),
      Object.assign(new Error('Rate exceeded'), { name: 'ThrottlingException' }),
    ];

    for (const failure of failures) {
      const client = new FakeOrdersDocumentClient();
      const repository = buildRepository(client);
      client.failNext = failure;

      let captured: unknown;
      try {
        await repository.list();
      } catch (error) {
        captured = error;
      }

      expect(captured).toBeInstanceOf(Error);
      const retryable =
        (captured as { retryable?: boolean }).retryable ??
        (captured as { isRetryable?: boolean }).isRetryable;
      expect(retryable).toBe(true);

      const message = captured instanceof Error ? captured.message : String(captured);
      expect(message).not.toMatch(/AKIA|secret|credential/i);
    }
  });
});

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
import { CreateOrder, InvalidOrderError } from '../application/use-cases/create-order.use-case';
import { CreateOrderInput } from '../domain/models/create-order-input.model';
import { Order } from '../domain/models/order.model';
import { OrdersRepository } from '../domain/ports/orders.repository';

type ExecutableCreateOrder = {
  execute(input: CreateOrderInput): Promise<Order>;
};

class InMemoryOrdersRepository {
  readonly created: Order[] = [];

  async create(order: Order): Promise<Order> {
    this.created.push(order);
    return order;
  }

  async list(): Promise<Order[]> {
    return [...this.created];
  }
}

function buildUseCase(repository: InMemoryOrdersRepository): ExecutableCreateOrder {
  const CreateOrderConstructor = CreateOrder as unknown as new (
    ordersRepository: OrdersRepository,
    idGenerator: () => string,
    clock: () => Date,
  ) => ExecutableCreateOrder;

  return new CreateOrderConstructor(
    repository as unknown as OrdersRepository,
    () => 'order-001',
    () => new Date('2026-01-15T10:00:00.000Z'),
  );
}

describe('CreateOrder', () => {
  it('crea una orden válida y confirma la persistencia', async () => {
    const repository = new InMemoryOrdersRepository();
    const useCase = buildUseCase(repository);
    const input: CreateOrderInput = {
      customerName: 'Ada Lovelace',
      items: [
        { productName: 'Teclado', quantity: 2, unitPrice: 10 },
        { productName: 'Mouse', quantity: 1, unitPrice: 5 },
      ],
    };

    const order = await useCase.execute(input);

    expect(repository.created).toHaveLength(1);
    expect(order).toEqual(repository.created[0]);
    expect(order.id).toBeTruthy();
    expect(order.customerName).toBe('Ada Lovelace');
    expect(order.items).toEqual(input.items);
    expect(order.totalAmount).toBe(25);
    expect(order.status).toBeTruthy();
    expect(Date.parse(order.createdAt)).not.toBeNaN();
    expect(Date.parse(order.updatedAt)).not.toBeNaN();
  });

  it('rechaza una orden inválida sin escribir', async () => {
    const invalidInputs: CreateOrderInput[] = [
      {
        customerName: '   ',
        items: [{ productName: 'Teclado', quantity: 1, unitPrice: 10 }],
      },
      {
        customerName: 'Ada Lovelace',
        items: [{ productName: 'Teclado', quantity: 0, unitPrice: 10 }],
      },
    ];

    for (const input of invalidInputs) {
      const repository = new InMemoryOrdersRepository();
      const useCase = buildUseCase(repository);

      await expect(useCase.execute(input)).rejects.toBeInstanceOf(InvalidOrderError);
      expect(repository.created).toHaveLength(0);
    }
  });
});

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import { ListOrders } from '../application/use-cases/list-orders.use-case';
import { Order } from '../domain/models/order.model';
import { OrdersRepository } from '../domain/ports/orders.repository';

function buildOrder(id: string, createdAt: string): Order {
  return {
    id,
    customerName: `Cliente ${id}`,
    items: [{ productName: 'Producto de prueba', quantity: 1, unitPrice: 1000 }],
    status: 'PENDING' as Order['status'],
    totalAmount: 1000,
    createdAt,
    updatedAt: createdAt,
  };
}

describe('ListOrders', () => {
  it('devuelve las ordenes con orden determinista', async () => {
    const source = [
      buildOrder('order-001', '2026-01-10T10:00:00.000Z'),
      buildOrder('order-002', '2026-03-10T10:00:00.000Z'),
      buildOrder('order-003', '2026-02-10T10:00:00.000Z'),
    ];
    const repository = {
      list: async (): Promise<Order[]> => source,
    };
    const useCase = new ListOrders(repository as unknown as OrdersRepository);

    const result = await useCase.execute();

    expect(result.map((order) => order.id)).toEqual([
      'order-002',
      'order-003',
      'order-001',
    ]);
    expect(source.map((order) => order.id)).toEqual([
      'order-001',
      'order-002',
      'order-003',
    ]);
    expect(result).not.toBe(source);
  });

  it('propaga un fallo de lectura', async () => {
    const storageError = new Error('DynamoDB no está disponible.');
    storageError.name = 'OrdersStorageError';

    const repository = {
      list: async (): Promise<Order[]> => {
        throw storageError;
      },
    };
    const useCase = new ListOrders(repository as unknown as OrdersRepository);

    await expect(useCase.execute()).rejects.toBe(storageError);
  });
});

// === ARCHIVO: api/src/acceptance/f4.test.ts ===
import { UpdateOrder } from '../application/use-cases/update-order.use-case';
import { Order } from '../domain/models/order.model';
import { OrderKey } from '../domain/models/order-key.model';
import { UpdateOrderInput } from '../domain/models/update-order-input.model';
import { OrdersRepository } from '../domain/ports/orders.repository';

class UpdateOrderRepositoryDouble {
  readonly lookups: OrderKey[] = [];
  readonly updates: Order[] = [];

  constructor(private storedOrder: Order | null) {}

  async findById(key: OrderKey): Promise<Order | null> {
    this.lookups.push(key);

    if (this.storedOrder !== null && this.storedOrder.id === key.id) {
      return this.storedOrder;
    }

    return null;
  }

  async update(order: Order): Promise<Order> {
    this.updates.push(order);
    this.storedOrder = order;
    return order;
  }
}

async function captureRejection(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise;
  } catch (error) {
    return error;
  }
  throw new Error('Se esperaba un rechazo y la promesa se resolvió');
}

function buildOrder(): Order {
  return {
    id: 'order-001',
    customerName: 'Ada Lovelace',
    items: [{ productName: 'Libro', quantity: 1, unitPrice: 50000 }],
    status: 'PENDING' as Order['status'],
    totalAmount: 50000,
    createdAt: '2026-01-15T10:00:00.000Z',
    updatedAt: '2026-01-15T10:00:00.000Z',
  };
}

describe('UpdateOrder', () => {
  it('actualiza campos permitidos de una orden existente', async () => {
    const original = buildOrder();
    const repository = new UpdateOrderRepositoryDouble(original);
    const useCase = new UpdateOrder(
      repository as unknown as OrdersRepository,
      () => new Date('2026-02-20T12:30:00.000Z'),
    );
    const patch: UpdateOrderInput = {
      customerName: '  Grace Hopper  ',
      items: [{ productName: 'Compilador', quantity: 2, unitPrice: 75000 }],
      status: 'CONFIRMED' as UpdateOrderInput['status'],
    };

    const result = await useCase.execute('order-001', patch);

    expect(result.id).toBe(original.id);
    expect(result.createdAt).toBe(original.createdAt);
    expect(result.customerName).toBe('Grace Hopper');
    expect(result.status).toBe('CONFIRMED');
    expect(result.totalAmount).toBe(150000);
    expect(result.updatedAt).toBe('2026-02-20T12:30:00.000Z');
    expect(repository.lookups).toEqual([{ id: 'order-001' }]);
    expect(repository.updates).toHaveLength(1);
    expect(repository.updates[0]).toEqual(result);
  });

  it('rechaza actualizar una orden inexistente', async () => {
    const repository = new UpdateOrderRepositoryDouble(null);
    const useCase = new UpdateOrder(repository as unknown as OrdersRepository);
    const patch: UpdateOrderInput = {
      status: 'CANCELLED' as UpdateOrderInput['status'],
    };

    const error = await captureRejection(useCase.execute('order-inexistente', patch));

    expect(error).toBeInstanceOf(Error);
    expect((error as Error).name).toBe('OrderNotFoundError');
    expect(repository.lookups).toEqual([{ id: 'order-inexistente' }]);
    expect(repository.updates).toHaveLength(0);
  });
});

// === ARCHIVO: api/src/acceptance/f5.test.ts ===
import { DeleteOrder } from '../application/use-cases/delete-order.use-case';
import { Order } from '../domain/models/order.model';
import { OrderKey } from '../domain/models/order-key.model';
import { OrdersRepository } from '../domain/ports/orders.repository';

// Doble en memoria del repositorio: registra las búsquedas y las eliminaciones
// para verificar el comportamiento del caso de uso sin tocar DynamoDB.
class DeleteOrderRepositoryDouble {
  readonly lookups: OrderKey[] = [];
  readonly deletions: OrderKey[] = [];

  constructor(private storedOrder: Order | null) {}

  async findById(key: OrderKey): Promise<Order | null> {
    this.lookups.push(key);

    if (this.storedOrder !== null && this.storedOrder.id === key.id) {
      return this.storedOrder;
    }

    return null;
  }

  async delete(key: OrderKey): Promise<void> {
    this.deletions.push(key);
    this.storedOrder = null;
  }
}

function buildOrder(): Order {
  return {
    id: 'order-001',
    customerName: 'Katherine Johnson',
    items: [{ productName: 'Calculadora', quantity: 1, unitPrice: 80000 }],
    status: 'PENDING' as Order['status'],
    totalAmount: 80000,
    createdAt: '2026-01-15T10:00:00.000Z',
    updatedAt: '2026-01-15T10:00:00.000Z',
  };
}

describe('DeleteOrder', () => {
  it('elimina una orden existente', async () => {
    const repository = new DeleteOrderRepositoryDouble(buildOrder());
    const useCase = new DeleteOrder(repository as unknown as OrdersRepository);

    await expect(useCase.execute('order-001')).resolves.toBeUndefined();

    expect(repository.lookups).toEqual([{ id: 'order-001' }]);
    expect(repository.deletions).toEqual([{ id: 'order-001' }]);
    expect(repository.deletions).toHaveLength(1);
  });

  it('rechaza eliminar una orden inexistente', async () => {
    const repository = new DeleteOrderRepositoryDouble(null);
    const useCase = new DeleteOrder(repository as unknown as OrdersRepository);

    await expect(useCase.execute('order-inexistente')).rejects.toThrow();

    expect(repository.lookups).toEqual([{ id: 'order-inexistente' }]);
    expect(repository.deletions).toHaveLength(0);
  });
});

// === ARCHIVO: api/src/interfaces/http/dto/order-item.request.ts ===
import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

/**
 * DTO de entrada que representa una linea de orden dentro de una peticion HTTP.
 * Se valida de forma anidada junto con la orden y mantiene el contrato REST
 * separado de los modelos internos del dominio.
 */
export class OrderItemRequest {
  @IsString({ message: 'productName debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'productName es obligatorio' })
  @MinLength(2, { message: 'productName debe tener al menos 2 caracteres' })
  @MaxLength(120, { message: 'productName no puede exceder 120 caracteres' })
  productName!: string;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 0 },
    { message: 'quantity debe ser un numero entero' },
  )
  @IsPositive({ message: 'quantity debe ser mayor que cero' })
  quantity!: number;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'unitPrice debe ser un numero con maximo 2 decimales' },
  )
  @IsPositive({ message: 'unitPrice debe ser mayor que cero' })
  unitPrice!: number;
}

// === ARCHIVO: api/src/interfaces/http/dto/create-order.request.ts ===
import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { OrderItemRequest } from './order-item.request';

/**
 * DTO de entrada para crear una orden desde la interfaz HTTP.
 * El total, el identificador, el estado y las fechas no viajan en la peticion:
 * los calcula el caso de uso para evitar que el cliente altere invariantes.
 */
export class CreateOrderRequest {
  @IsString({ message: 'customerName debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'customerName es obligatorio' })
  @MinLength(3, { message: 'customerName debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'customerName no puede exceder 100 caracteres' })
  customerName!: string;

  @IsArray({ message: 'items debe ser un arreglo de lineas de orden' })
  @ArrayNotEmpty({ message: 'items debe contener al menos una linea de orden' })
  @ValidateNested({
    each: true,
    message: 'cada linea de orden debe tener datos validos',
  })
  @Type(() => OrderItemRequest)
  items!: OrderItemRequest[];
}

// === ARCHIVO: api/src/interfaces/http/dto/update-order.request.ts ===
import { Transform, Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { OrderItemRequest } from './order-item.request';

/**
 * Contrato de entrada para la actualización parcial de una orden.
 *
 * Cada campo es opcional de forma independiente, pero si se envía debe cumplir
 * las mismas reglas que en la creación. La capa HTTP solo valida forma: las
 * decisiones sobre qué campos son modificables y cómo se combinan con la orden
 * existente pertenecen al caso de uso de actualización.
 */
export class UpdateOrderRequest {
  @IsOptional()
  @IsString({ message: 'customerName debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'customerName no puede estar vacío' })
  @MaxLength(120, { message: 'customerName no puede superar 120 caracteres' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  customerName?: string;

  @IsOptional()
  @IsArray({ message: 'items debe ser un arreglo de productos' })
  @ArrayNotEmpty({ message: 'items no puede ser un arreglo vacío cuando se envía' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemRequest)
  items?: OrderItemRequest[];

  @IsOptional()
  @IsString({ message: 'status debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'status no puede estar vacío' })
  @MaxLength(40, { message: 'status no puede superar 40 caracteres' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  status?: string;
}

// === ARCHIVO: api/src/interfaces/http/dto/order.response.ts ===
/**
 * Contratos de salida HTTP del recurso de órdenes.
 *
 * Estos tipos son la frontera pública de la API: describen exactamente lo que
 * un cliente puede consumir y aíslan al dominio de la forma en que DynamoDB
 * almacena los atributos. Ningún campo interno de persistencia debe agregarse
 * aquí, aunque exista en la tabla.
 */
export class OrderItemResponse {
  readonly productName: string;
  readonly quantity: number;
  readonly unitPrice: number;

  constructor(productName: string, quantity: number, unitPrice: number) {
    this.productName = productName;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
  }
}

export class OrderResponse {
  readonly id: string;
  readonly customerName: string;
  readonly items: OrderItemResponse[];
  readonly status: string;
  readonly totalAmount: number;
  readonly createdAt: string;
  readonly updatedAt: string;

  constructor(
    id: string,
    customerName: string,
    items: OrderItemResponse[],
    status: string,
    totalAmount: number,
    createdAt: string,
    updatedAt: string,
  ) {
    this.id = id;
    this.customerName = customerName;
    this.items = items;
    this.status = status;
    this.totalAmount = totalAmount;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

// === ARCHIVO: api/src/interfaces/http/presenters/order.presenter.ts ===
import { Injectable } from '@nestjs/common';
import { Order } from '../../../domain/models/order.model';
import { OrderItemResponse, OrderResponse } from '../dto/order.response';

type OrderItemSnapshot = Order['items'][number];

/**
 * Traduce el modelo de dominio al contrato HTTP de órdenes.
 *
 * El presenter copia únicamente campos públicos: aunque el adaptador de
 * persistencia entregue una orden con atributos adicionales, la respuesta no
 * los expone. También normaliza números y fechas para que el cliente reciba
 * valores estables aunque el origen tenga representaciones distintas.
 */
@Injectable()
export class OrderPresenter {
  toResponse(order: Order): OrderResponse {
    return new OrderResponse(
      order.id,
      order.customerName,
      this.toItems(order.items),
      order.status,
      this.toAmount(order.totalAmount),
      this.toIsoDate(order.createdAt),
      this.toIsoDate(order.updatedAt),
    );
  }

  toResponseList(orders: Order[]): OrderResponse[] {
    if (!Array.isArray(orders)) {
      return [];
    }
    return orders.map((order) => this.toResponse(order));
  }

  private toItems(items: Order['items']): OrderItemResponse[] {
    if (!Array.isArray(items)) {
      return [];
    }
    return items.map((item) => this.toItem(item));
  }

  private toItem(item: OrderItemSnapshot): OrderItemResponse {
    return new OrderItemResponse(
      item.productName,
      this.toInteger(item.quantity),
      this.toAmount(item.unitPrice),
    );
  }

  private toAmount(value: unknown): number {
    const parsed = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(parsed)) {
      return 0;
    }
    return Math.round(parsed * 100) / 100;
  }

  private toInteger(value: unknown): number {
    const parsed = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(parsed) ? Math.trunc(parsed) : 0;
  }

  private toIsoDate(value: unknown): string {
    if (value instanceof Date) {
      return value.toISOString();
    }
    if (typeof value === 'string') {
      return value;
    }
    if (value === null || value === undefined) {
      return '';
    }
    return String(value);
  }
}

// === ARCHIVO: api/src/interfaces/http/orders.controller.ts ===
import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  NotFoundException,
  Optional,
  Param,
  Post,
  Put,
  ServiceUnavailableException,
} from '@nestjs/common';
import { CreateOrder } from '../../application/use-cases/create-order.use-case';
import { DeleteOrder } from '../../application/use-cases/delete-order.use-case';
import { ListOrders } from '../../application/use-cases/list-orders.use-case';
import { UpdateOrder } from '../../application/use-cases/update-order.use-case';
import { CreateOrderRequest } from './dto/create-order.request';
import { OrderResponse } from './dto/order.response';
import { UpdateOrderRequest } from './dto/update-order.request';
import { OrderPresenter } from './presenters/order.presenter';

// Adaptador de entrada HTTP: traduce peticiones a casos de uso y respuestas a DTO.
// No contiene reglas de negocio ni lógica de persistencia.
@Controller('orders')
export class OrdersController {
  private readonly presenter: OrderPresenter;

  constructor(
    private readonly orderCreation: CreateOrder,
    private readonly orderListing: ListOrders,
    private readonly orderModification: UpdateOrder,
    private readonly orderRemoval: DeleteOrder,
    @Optional() presenter?: OrderPresenter,
  ) {
    this.presenter = presenter ?? new OrderPresenter();
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll(): Promise<OrderResponse[]> {
    const orders = await this.run(() => this.orderListing.execute());
    return this.presenter.toResponseList(orders);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async submit(@Body() body: CreateOrderRequest): Promise<OrderResponse> {
    const order = await this.run(() => this.orderCreation.execute(body));
    return this.presenter.toResponse(order);
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async replace(
    @Param('id') id: string,
    @Body() body: UpdateOrderRequest,
  ): Promise<OrderResponse> {
    const order = await this.run(() => this.orderModification.execute(id, body));
    return this.presenter.toResponse(order);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    await this.run(() => this.orderRemoval.execute(id));
  }

  private async run<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  private toHttpException(error: unknown): HttpException {
    if (error instanceof HttpException) {
      return error;
    }

    const raw = (
      typeof error === 'object' && error !== null ? error : {}
    ) as Record<string, unknown>;
    const name = typeof raw.name === 'string' ? raw.name.toLowerCase() : '';
    const code = typeof raw.code === 'string' ? raw.code.toLowerCase() : '';
    const message = (
      typeof raw.message === 'string'
        ? raw.message
        : typeof error === 'string'
          ? error
          : ''
    ).toLowerCase();
    const status =
      typeof raw.statusCode === 'number'
        ? raw.statusCode
        : typeof raw.status === 'number'
          ? raw.status
          : undefined;
    const fingerprint = `${name} ${code} ${message}`;

    // Los fallos de infraestructura se ocultan detrás de un 503 uniforme.
    if (
      name.includes('storage') ||
      name.includes('dynamo') ||
      name.includes('throttl') ||
      name.includes('provisioned') ||
      name.includes('timeout') ||
      name.includes('unavailable')
    ) {
      return new ServiceUnavailableException('Orders storage is unavailable');
    }

    if (
      name.includes('notfound') ||
      status === 404 ||
      /not found|does not exist|no encontrad/.test(fingerprint)
    ) {
      return new NotFoundException('Order not found');
    }

    if (
      name.includes('conflict') ||
      name.includes('conditionalcheck') ||
      status === 409 ||
      /conflict|already ?exists|duplicate|ya existe|conflicto/.test(fingerprint)
    ) {
      return new ConflictException('The order conflicts with the current state');
    }

    if (
      name.includes('validation') ||
      name.includes('invalid') ||
      name.includes('badrequest') ||
      status === 400 ||
      /validation|invalid|required|bad request|\bmust\b|obligatori|inválid/.test(
        fingerprint,
      )
    ) {
      return new BadRequestException('The order request is invalid');
    }

    return new ServiceUnavailableException('Orders storage is unavailable');
  }
}

// === ARCHIVO: api/src/infrastructure/config/app-environment.ts ===
import { config as loadDotEnv } from 'dotenv';

export const APP_ENVIRONMENT = 'APP_ENVIRONMENT';
export const ORDERS_TABLE_NAME = 'ORDERS_TABLE_NAME';

export interface AppEnvironment {
  readonly port: number;
  readonly awsRegion: string;
  readonly ordersTableName: string;
  readonly dynamoDbEndpoint?: string;
}

const DEFAULT_PORT = 3000;
const DEFAULT_AWS_REGION = 'us-east-1';

export function loadAppEnvironment(environment: NodeJS.ProcessEnv = process.env): AppEnvironment {
  if (environment === process.env) {
    loadDotEnv();
  }

  const port = readPort(environment.PORT);
  const awsRegion = readOptionalValue(environment.AWS_REGION, 'AWS_REGION') ?? DEFAULT_AWS_REGION;
  const ordersTableName = readRequiredValue(environment.ORDERS_TABLE_NAME, 'ORDERS_TABLE_NAME');
  const rawEndpoint = readOptionalValue(environment.DYNAMODB_ENDPOINT, 'DYNAMODB_ENDPOINT');
  const dynamoDbEndpoint = rawEndpoint ? validateEndpoint(rawEndpoint) : undefined;

  return Object.freeze({
    port,
    awsRegion,
    ordersTableName,
    ...(dynamoDbEndpoint ? { dynamoDbEndpoint } : {}),
  });
}

function readRequiredValue(rawValue: string | undefined, variableName: string): string {
  if (typeof rawValue !== 'string' || rawValue.trim().length === 0) {
    throw new Error(`La variable de entorno ${variableName} es obligatoria y no puede estar vacia.`);
  }

  return rawValue.trim();
}

function readOptionalValue(rawValue: string | undefined, variableName: string): string | undefined {
  if (rawValue === undefined || rawValue.trim().length === 0) {
    return undefined;
  }

  const value = rawValue.trim();
  if (/\s/.test(value)) {
    throw new Error(`La variable de entorno ${variableName} contiene espacios no validos.`);
  }

  return value;
}

function readPort(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('La variable de entorno PORT debe ser un numero entero entre 1 y 65535.');
  }

  return port;
}

function validateEndpoint(rawValue: string): string {
  let endpoint: URL;

  try {
    endpoint = new URL(rawValue);
  } catch {
    throw new Error('DYNAMODB_ENDPOINT debe ser una URL absoluta valida, por ejemplo http://localhost:8000.');
  }

  if (endpoint.protocol !== 'http:' && endpoint.protocol !== 'https:') {
    throw new Error('DYNAMODB_ENDPOINT solo admite los protocolos http o https.');
  }

  if (endpoint.username.length > 0 || endpoint.password.length > 0) {
    throw new Error('DYNAMODB_ENDPOINT no debe incluir credenciales embebidas.');
  }

  return rawValue;
}

// === ARCHIVO: api/src/infrastructure/aws/dynamodb-client.provider.ts ===
import type { Provider } from '@nestjs/common';
import { DynamoDBClient, type DynamoDBClientConfig } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { APP_ENVIRONMENT, loadAppEnvironment, type AppEnvironment } from '../config/app-environment';

export const DYNAMODB_DOCUMENT_CLIENT = 'DYNAMODB_DOCUMENT_CLIENT';

export function createDynamoDbDocumentClient(environment: AppEnvironment): DynamoDBDocumentClient {
  const clientConfiguration: DynamoDBClientConfig = {
    region: environment.awsRegion,
  };

  if (environment.dynamoDbEndpoint) {
    clientConfiguration.endpoint = environment.dynamoDbEndpoint;
  }

  // No se configuran credenciales explicitamente: el SDK resuelve la cadena por defecto
  // desde variables de entorno, configuracion compartida o el rol del entorno de ejecucion.
  const dynamoDbClient = new DynamoDBClient(clientConfiguration);

  return DynamoDBDocumentClient.from(dynamoDbClient, {
    marshallOptions: {
      removeUndefinedValues: true,
    },
  });
}

export const appEnvironmentProvider: Provider = {
  provide: APP_ENVIRONMENT,
  useFactory: (): AppEnvironment => loadAppEnvironment(),
};

export const dynamoDbDocumentClientProvider: Provider = {
  provide: DYNAMODB_DOCUMENT_CLIENT,
  useFactory: (environment: AppEnvironment): DynamoDBDocumentClient =>
    createDynamoDbDocumentClient(environment),
  inject: [APP_ENVIRONMENT],
};

// === ARCHIVO: api/src/interfaces/http/filters/order-exception.filter.ts ===
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { InvalidOrderError } from '../../../application/use-cases/create-order.use-case';

interface ErrorResponseBody {
  statusCode: number;
  error: string;
  message: string;
  path: string;
  timestamp: string;
}

interface ResolvedError {
  statusCode: number;
  error: string;
  message: string;
}

// Traduce errores de dominio y de infraestructura a respuestas HTTP estables.
// Los errores de almacenamiento se reconocen por nombre para no acoplar el filtro
// a rutas de archivos de dominio que cambian entre lotes.
// Los mensajes internos del AWS SDK nunca viajan al cliente: solo se registran en servidor.
@Catch()
export class OrderExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(OrderExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const response = http.getResponse<Response>();
    const request = http.getRequest<Request>();

    if (response.headersSent) {
      this.logger.warn('La respuesta ya fue enviada; se omite el filtro de errores.');
      return;
    }

    const resolved = this.resolve(exception);
    this.log(exception, resolved, request);

    const body: ErrorResponseBody = {
      statusCode: resolved.statusCode,
      error: resolved.error,
      message: resolved.message,
      path: request?.url ?? '',
      timestamp: new Date().toISOString(),
    };

    response.status(resolved.statusCode).json(body);
  }

  private resolve(exception: unknown): ResolvedError {
    if (exception instanceof HttpException) {
      return this.fromHttpException(exception);
    }
    const name = this.nameOf(exception);

    if (exception instanceof InvalidOrderError || name === 'InvalidOrderError') {
      return {
        statusCode: HttpStatus.BAD_REQUEST,
        error: 'Bad Request',
        message: this.safeMessage(exception, 'La orden enviada no es válida.'),
      };
    }
    if (name === 'OrderNotFoundError') {
      return {
        statusCode: HttpStatus.NOT_FOUND,
        error: 'Not Found',
        message: this.safeMessage(exception, 'La orden solicitada no existe.'),
      };
    }
    if (name === 'OrderConflictError' || name === 'ConflictError') {
      return {
        statusCode: HttpStatus.CONFLICT,
        error: 'Conflict',
        message: this.safeMessage(
          exception,
          'La operación entra en conflicto con el estado actual de la orden.',
        ),
      };
    }
    if (name === 'OrdersStorageError') {
      // Mensaje genérico: el detalle de DynamoDB queda solo en los logs del servidor.
      return {
        statusCode: HttpStatus.SERVICE_UNAVAILABLE,
        error: 'Service Unavailable',
        message:
          'El almacenamiento de órdenes no está disponible temporalmente. Intenta de nuevo más tarde.',
      };
    }
    return {
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      error: 'Internal Server Error',
      message: 'Ocurrió un error inesperado al procesar la orden.',
    };
  }

  private fromHttpException(exception: HttpException): ResolvedError {
    const statusCode = exception.getStatus();
    const payload = exception.getResponse();
    let message = exception.message;

    if (typeof payload === 'string' && payload.trim().length > 0) {
      message = payload;
    } else if (payload && typeof payload === 'object') {
      const raw = (payload as { message?: unknown }).message;
      if (Array.isArray(raw)) {
        message = raw.map((item) => String(item)).join('; ');
      } else if (typeof raw === 'string' && raw.trim().length > 0) {
        message = raw;
      }
    }

    return {
      statusCode,
      error: this.reasonFor(statusCode),
      message: message && message.trim().length > 0 ? message : 'Solicitud inválida.',
    };
  }

  private nameOf(exception: unknown): string {
    if (exception instanceof Error) {
      return exception.name;
    }
    if (exception && typeof exception === 'object' && 'name' in exception) {
      const value = (exception as { name?: unknown }).name;
      return typeof value === 'string' ? value : '';
    }
    return '';
  }

  private safeMessage(exception: unknown, fallback: string): string {
    if (exception instanceof Error && typeof exception.message === 'string') {
      return exception.message.trim().length > 0 ? exception.message : fallback;
    }
    return fallback;
  }

  private reasonFor(statusCode: number): string {
    switch (statusCode) {
      case HttpStatus.BAD_REQUEST:
        return 'Bad Request';
      case HttpStatus.NOT_FOUND:
        return 'Not Found';
      case HttpStatus.CONFLICT:
        return 'Conflict';
      case HttpStatus.UNPROCESSABLE_ENTITY:
        return 'Unprocessable Entity';
      case HttpStatus.SERVICE_UNAVAILABLE:
        return 'Service Unavailable';
      default:
        return statusCode >= 500 ? 'Internal Server Error' : 'Error';
    }
  }

  private log(exception: unknown, resolved: ResolvedError, request: Request): void {
    const method = request?.method ?? 'UNKNOWN';
    const path = request?.url ?? '';
    const summary = `${method} ${path} -> ${resolved.statusCode} ${resolved.error}`;

    if (resolved.statusCode >= 500) {
      const stack = exception instanceof Error ? exception.stack : undefined;
      const detail = exception instanceof Error ? exception.message : String(exception);
      this.logger.error(`${summary} | ${detail}`, stack);
      return;
    }
    this.logger.warn(`${summary} | ${resolved.message}`);
  }
}

// === ARCHIVO: api/src/main.ts ===
import 'reflect-metadata';

import 'dotenv/config';

import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { loadAppEnvironment as readAppEnvironment } from './infrastructure/config/app-environment';
import { OrderExceptionFilter } from './interfaces/http/filters/order-exception.filter';

const DEFAULT_CORS_ORIGINS = ['http://localhost:5173'];

function resolveCorsOrigins(rawValue: string | undefined): string[] {
  if (rawValue === undefined || rawValue.trim().length === 0) {
    return DEFAULT_CORS_ORIGINS;
  }

  const origins = rawValue
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return origins.length > 0 ? origins : DEFAULT_CORS_ORIGINS;
}

async function bootstrap(): Promise<void> {
  const environment = readAppEnvironment(process.env);
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new OrderExceptionFilter());
  app.enableCors({
    origin: resolveCorsOrigins(process.env.CORS_ORIGINS),
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
  });
  app.enableShutdownHooks();

  await app.listen(environment.port);
  logger.log(
    `API de ordenes escuchando en http://localhost:${environment.port} (tabla ${environment.ordersTableName}, region ${environment.awsRegion})`,
  );
}

void bootstrap().catch((error: unknown) => {
  const logger = new Logger('Bootstrap');
  const detail = error instanceof Error ? (error.stack ?? error.message) : String(error);
  logger.error(`No fue posible iniciar la API de ordenes: ${detail}`);
  process.exitCode = 1;
});

// === ARCHIVO: api/src/app.module.ts ===
import { Logger, Module, OnModuleInit } from '@nestjs/common';

import { OrdersModule } from './orders.module';

/**
 * Modulo raiz de la API de ordenes.
 *
 * La aplicacion sigue una arquitectura hexagonal por feature: el dominio y los
 * casos de uso no conocen NestJS, HTTP ni DynamoDB; el adaptador de entrada
 * REST vive en interfaces/http y el adaptador de salida en
 * infrastructure/persistence. Este modulo unicamente compone la feature de
 * ordenes, cuya configuracion de entorno (puerto, region AWS, tabla y endpoint
 * opcional) se resuelve en el arranque y en el proveedor del cliente DynamoDB.
 */
@Module({
  imports: [OrdersModule],
})
export class AppModule implements OnModuleInit {
  private readonly logger = new Logger(AppModule.name);

  onModuleInit(): void {
    this.logger.log('Feature de ordenes compuesta; rutas /orders disponibles para el cliente.');
  }
}

// === ARCHIVO: api/src/orders.module.ts ===
import { Module, Provider } from '@nestjs/common';

import { CreateOrder } from './application/use-cases/create-order.use-case';
import { DeleteOrder } from './application/use-cases/delete-order.use-case';
import { ListOrders } from './application/use-cases/list-orders.use-case';
import { UpdateOrder } from './application/use-cases/update-order.use-case';
import { OrdersRepository } from './domain/ports/orders.repository';
import { dynamoDbDocumentClientProvider as dynamoDBDocumentClientProvider } from './infrastructure/aws/dynamodb-client.provider';
import { DynamoOrdersRepository } from './infrastructure/persistence/dynamodb/dynamo-orders.repository';
import { OrdersController } from './interfaces/http/orders.controller';
import { OrderPresenter } from './interfaces/http/presenters/order.presenter';

/**
 * Token de inyeccion del puerto de ordenes. Se declara en la capa de
 * composicion para que dominio y aplicacion dependan solo de la abstraccion,
 * sin acoplarse al mecanismo de inyeccion del framework.
 */
export const ORDERS_REPOSITORY = Symbol('ORDERS_REPOSITORY');

const ordersRepositoryProvider: Provider = {
  provide: ORDERS_REPOSITORY,
  useClass: DynamoOrdersRepository,
};

const createOrderProvider: Provider = {
  provide: CreateOrder,
  useFactory: (ordersRepository: OrdersRepository): CreateOrder => new CreateOrder(ordersRepository),
  inject: [ORDERS_REPOSITORY],
};

const listOrdersProvider: Provider = {
  provide: ListOrders,
  useFactory: (ordersRepository: OrdersRepository): ListOrders => new ListOrders(ordersRepository),
  inject: [ORDERS_REPOSITORY],
};

const updateOrderProvider: Provider = {
  provide: UpdateOrder,
  useFactory: (ordersRepository: OrdersRepository): UpdateOrder => new UpdateOrder(ordersRepository),
  inject: [ORDERS_REPOSITORY],
};

const deleteOrderProvider: Provider = {
  provide: DeleteOrder,
  useFactory: (ordersRepository: OrdersRepository): DeleteOrder => new DeleteOrder(ordersRepository),
  inject: [ORDERS_REPOSITORY],
};

@Module({
  controllers: [OrdersController],
  providers: [
    dynamoDBDocumentClientProvider,
    ordersRepositoryProvider,
    createOrderProvider,
    listOrdersProvider,
    updateOrderProvider,
    deleteOrderProvider,
    OrderPresenter,
    ListOrders,
  ],
  exports: [ORDERS_REPOSITORY],
})
export class OrdersModule {}

// === ARCHIVO: api/src/domain/models/order.model.ts ===
// Modelo del dominio de ordenes. No depende de NestJS, AWS ni DynamoDB.
// El puerto OrdersRepository vive en el dominio: la infraestructura lo implementa.

export interface OrderItem {
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  status: string;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderKey {
  id: string;
}

export interface OrdersRepository {
  create(order: Order): Promise<Order>;
  findById(key: OrderKey): Promise<Order | null>;
  list(): Promise<Order[]>;
  update(order: Order): Promise<Order>;
  delete(key: OrderKey): Promise<void>;
}

// === ARCHIVO: api/src/domain/models/order-key.model.ts ===
// Clave de identidad de una orden en el almacenamiento.
// El dominio solo conoce el identificador lógico; la forma de la clave física
// (partition key, sort key, etc.) es responsabilidad del adaptador de persistencia.

export interface OrderKey {
  id: string;
}

export function orderKeyOf(id: string): OrderKey {
  return { id };
}

// === ARCHIVO: api/src/domain/ports/orders.repository.ts ===
// Puerto de salida de órdenes: el dominio define el contrato y la infraestructura lo implementa.
// Regla de dependencia: este archivo no importa NestJS, AWS SDK ni DynamoDB.

import { OrderKey } from '../models/order-key.model';

export interface OrderItem {
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  status: string;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderInput {
  customerName: string;
  items: OrderItem[];
}

export interface OrdersRepository {
  create(order: Order): Promise<Order>;
  findById(key: OrderKey): Promise<Order | null>;
  list(): Promise<Order[]>;
  update(order: Order): Promise<Order>;
  delete(key: OrderKey): Promise<void>;
}

// === ARCHIVO: api/src/domain/models/update-order-input.model.ts ===
import type { OrderItem } from './order.model';

// Entrada parcial para actualizar una orden existente. Solo los campos presentes se modifican.
export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItem[];
  status?: string;
}

// Campos que la actualización de una orden puede modificar. El id y createdAt nunca aparecen aquí.
export const UPDATABLE_ORDER_FIELDS: ReadonlyArray<keyof UpdateOrderInput> = [
  'customerName',
  'items',
  'status',
];

// Indica si la entrada trae al menos un campo modificable con un valor definido.
export function hasUpdatableFields(input: UpdateOrderInput): boolean {
  return UPDATABLE_ORDER_FIELDS.some((field) => input[field] !== undefined);
}

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build"
  },
  "dependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "devDependencies": {
    "@types/react": "18.3.31",
    "@types/react-dom": "18.3.7",
    "@vitejs/plugin-react": "4.7.0",
    "typescript": "5.7.3",
    "vite": "5.4.21"
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "strictPropertyInitialization": false,
    "noEmit": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "useDefineForClassFields": true,
    "types": [
      "vite/client"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts",
    "src/**/*.spec.tsx"
  ]
}

// === ARCHIVO: client/vite.config.ts ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });

// === ARCHIVO: client/index.html ===
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// === ARCHIVO: client/src/vite-env.d.ts ===
/// <reference types="vite/client" />

// === ARCHIVO: client/src/shared/config/api-config.ts ===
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

// === ARCHIVO: client/src/shared/lib/http-json-client.ts ===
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

// === ARCHIVO: client/src/features/orders/domain/order.model.ts ===
export interface OrderItem {
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  status: string;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export const ORDER_STATUSES = [
  'PENDING',
  'CONFIRMED',
  'IN_PREPARATION',
  'READY',
  'DELIVERED',
  'CANCELLED',
] as const;

export type KnownOrderStatus = (typeof ORDER_STATUSES)[number];
export type OrderStatus = string;

export const ORDER_STATUS = {
  pending: 'PENDING',
  confirmed: 'CONFIRMED',
  inPreparation: 'IN_PREPARATION',
  ready: 'READY',
  delivered: 'DELIVERED',
  cancelled: 'CANCELLED',
} as const;

export const ORDER_STATUS_OPTIONS: readonly OrderStatus[] = ORDER_STATUSES;

export const ORDER_STATUS_LABELS: Readonly<Record<string, string>> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  IN_PREPARATION: 'En preparación',
  READY: 'Lista',
  DELIVERED: 'Entregada',
  CANCELLED: 'Cancelada',
};

export function formatOrderStatus(status: string): string {
  const normalizedStatus = status.trim();

  if (normalizedStatus.length === 0) {
    return 'Sin estado';
  }

  const statusKey = normalizedStatus.replace(/[\s-]+/g, '_').toUpperCase();
  const knownLabel = ORDER_STATUS_LABELS[statusKey];

  if (knownLabel !== undefined) {
    return knownLabel;
  }

  return statusKey
    .toLowerCase()
    .split('_')
    .filter((word) => word.length > 0)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateOrderItemSubtotal(item: OrderItem): number {
  return roundCurrency(item.quantity * item.unitPrice);
}

export function calculateLineSubtotal(item: OrderItem): number {
  return calculateOrderItemSubtotal(item);
}

export function calculateOrderTotal(items: readonly OrderItem[]): number {
  const total = items.reduce(
    (accumulated, item) => accumulated + item.quantity * item.unitPrice,
    0,
  );

  return roundCurrency(total);
}

export function normalizeOrderItems(items: readonly OrderItem[]): OrderItem[] {
  return items.map((item) => ({
    productName: item.productName.trim(),
    quantity: item.quantity,
    unitPrice: item.unitPrice,
  }));
}

export function areOrderItemsEqual(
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.productName === 'string' &&
    isFiniteNumber(value.quantity) &&
    isFiniteNumber(value.unitPrice)
  );
}

export function isOrder(value: unknown): value is Order {
  if (!isRecord(value) || !Array.isArray(value.items)) {
    return false;
  }

  return (
    typeof value.id === 'string' &&
    typeof value.customerName === 'string' &&
    value.items.every(isOrderItem) &&
    typeof value.status === 'string' &&
    isFiniteNumber(value.totalAmount) &&
    typeof value.createdAt === 'string' &&
    typeof value.updatedAt === 'string'
  );
}

// === ARCHIVO: client/src/features/orders/domain/create-order-input.model.ts ===
import {
  isOrderItem,
  normalizeOrderItems,
  type OrderItem,
} from './order.model';

export interface CreateOrderInput {
  customerName: string;
  items: OrderItem[];
}

export type CreateOrderRequest = CreateOrderInput;
export type CreateOrderInputItem = OrderItem;

export function createEmptyOrderItem(): OrderItem {
  return {
    productName: '',
    quantity: 1,
    unitPrice: 0,
  };
}

export function normalizeCreateOrderInput(input: CreateOrderInput): CreateOrderInput {
  return {
    customerName: input.customerName.trim(),
    items: normalizeOrderItems(input.items),
  };
}

export function buildCreateOrderInput(
  customerName: string,
  items: readonly OrderItem[],
): CreateOrderInput {
  return normalizeCreateOrderInput({
    customerName,
    items: items.map((item) => ({ ...item })),
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isCreateOrderInput(value: unknown): value is CreateOrderInput {
  if (!isRecord(value) || !Array.isArray(value.items)) {
    return false;
  }

  return typeof value.customerName === 'string' && value.items.every(isOrderItem);
}

export function hasCreateOrderItems(input: CreateOrderInput): boolean {
  return input.items.length > 0;
}

export function hasValidCreateOrderItems(input: CreateOrderInput): boolean {
  return input.items.every(
    (item) =>
      item.productName.trim().length > 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      Number.isFinite(item.unitPrice) &&
      item.unitPrice >= 0,
  );
}

// === ARCHIVO: client/src/features/orders/domain/update-order-input.model.ts ===
import {
  areOrderItemsEqual,
  normalizeOrderItems,
  type Order,
  type OrderItem,
  type OrderStatus,
} from './order.model';

export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItem[];
  status?: OrderStatus;
}

export interface EditableOrderValues {
  customerName: string;
  items: OrderItem[];
  status: OrderStatus;
}

export type UpdateOrderRequest = UpdateOrderInput;

export function buildUpdateOrderInput(values: EditableOrderValues): UpdateOrderInput {
  return {
    customerName: values.customerName.trim(),
    items: normalizeOrderItems(values.items),
    status: values.status.trim(),
  };
}

export function buildUpdateOrderInputFromOrder(order: Order): UpdateOrderInput {
  return {
    customerName: order.customerName,
    items: order.items.map((item) => ({ ...item })),
    status: order.status,
  };
}

export function buildPartialUpdateOrderInput(
  currentOrder: Order,
  nextValues: EditableOrderValues,
): UpdateOrderInput {
  const updateInput: UpdateOrderInput = {};
  const normalizedCustomerName = nextValues.customerName.trim();
  const normalizedItems = normalizeOrderItems(nextValues.items);
  const normalizedStatus = nextValues.status.trim();

  if (normalizedCustomerName !== currentOrder.customerName) {
    updateInput.customerName = normalizedCustomerName;
  }

  if (!areOrderItemsEqual(normalizedItems, currentOrder.items)) {
    updateInput.items = normalizedItems;
  }

  if (normalizedStatus !== currentOrder.status) {
    updateInput.status = normalizedStatus;
  }

  return updateInput;
}

export function hasUpdateOrderInputChanges(input: UpdateOrderInput): boolean {
  return (
    input.customerName !== undefined ||
    input.items !== undefined ||
    input.status !== undefined
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isUpdateOrderInput(value: unknown): value is UpdateOrderInput {
  if (!isRecord(value)) {
    return false;
  }

  const hasValidCustomerName =
    value.customerName === undefined || typeof value.customerName === 'string';
  const hasValidStatus = value.status === undefined || typeof value.status === 'string';
  const hasValidItems = value.items === undefined || Array.isArray(value.items);

  return hasValidCustomerName && hasValidStatus && hasValidItems;
}

// === ARCHIVO: client/src/features/orders/domain/orders-gateway.error.ts ===
import {
  HttpJsonError,
  HttpNetworkError,
  isAbortError,
} from '../../../shared/lib/http-json-client';

export type OrdersGatewayErrorCategory =
  | 'validation'
  | 'notFound'
  | 'conflict'
  | 'storage'
  | 'network';

export type OrderGatewayErrorCategory = OrdersGatewayErrorCategory;

export interface OrdersGatewayErrorOptions {
  readonly status?: number;
  readonly details?: unknown;
  readonly cause?: unknown;
  readonly code?: string;
}

export interface SerializedOrdersGatewayError {
  readonly name: string;
  readonly message: string;
  readonly category: OrdersGatewayErrorCategory;
  readonly status: number | null;
  readonly code: string | null;
  readonly details: unknown;
}

export const ORDERS_GATEWAY_ERROR_MESSAGES: Readonly<
  Record<OrdersGatewayErrorCategory, string>
> = {
  validation: 'Revisa los datos de la orden antes de continuar.',
  notFound: 'La orden solicitada no existe o ya fue eliminada.',
  conflict: 'La orden cambió mientras la editabas. Recarga los datos e inténtalo de nuevo.',
  storage: 'El servicio de almacenamiento no pudo completar la operación.',
  network: 'No fue posible comunicarse con el servidor. Verifica tu conexión.',
};

export function isOrdersGatewayErrorCategory(
  value: string,
): value is OrdersGatewayErrorCategory {
  return (
    value === 'validation' ||
    value === 'notFound' ||
    value === 'conflict' ||
    value === 'storage' ||
    value === 'network'
  );
}

export function categoryFromHttpStatus(status: number): OrdersGatewayErrorCategory {
  if (status === 404) {
    return 'notFound';
  }

  if (status === 409) {
    return 'conflict';
  }

  if (status === 408 || status === 429) {
    return 'network';
  }

  if (status >= 500) {
    return 'storage';
  }

  if (status >= 400) {
    return 'validation';
  }

  return 'network';
}

function resolveCategory(first: string, second: string): OrdersGatewayErrorCategory {
  if (isOrdersGatewayErrorCategory(first)) {
    return first;
  }

  if (isOrdersGatewayErrorCategory(second)) {
    return second;
  }

  return 'network';
}

function resolveMessage(first: string, second: string): string {
  return isOrdersGatewayErrorCategory(first) ? second : first;
}

function messageForCategory(category: OrdersGatewayErrorCategory): string {
  return ORDERS_GATEWAY_ERROR_MESSAGES[category];
}

export class OrdersGatewayError extends Error {
  readonly category: OrdersGatewayErrorCategory;
  readonly status?: number;
  readonly details?: unknown;
  readonly cause?: unknown;
  readonly code?: string;

  constructor(
    message: string,
    category: OrdersGatewayErrorCategory,
    options?: OrdersGatewayErrorOptions,
  );
  constructor(
    category: OrdersGatewayErrorCategory,
    message: string,
    options?: OrdersGatewayErrorOptions,
  );
  constructor(
    first: string,
    second: string,
    options: OrdersGatewayErrorOptions = {},
  ) {
    super(resolveMessage(first, second));
    this.name = 'OrdersGatewayError';
    this.category = resolveCategory(first, second);
    this.status = options.status;
    this.details = options.details;
    this.cause = options.cause;
    this.code = options.code;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  static fromHttpError(
    error: HttpJsonError,
    fallbackMessage?: string,
  ): OrdersGatewayError {
    const category = categoryFromHttpStatus(error.status);
    const categoryMessage = messageForCategory(category);
    const resolvedMessage =
      category === 'conflict' || category === 'notFound'
        ? categoryMessage
        : error.message.trim() || fallbackMessage || categoryMessage;

    return new OrdersGatewayError(resolvedMessage, category, {
      status: error.status,
      details: error.body,
      cause: error,
      code: `HTTP_${error.status}`,
    });
  }

  static fromHttp(
    error: HttpJsonError,
    fallbackMessage?: string,
  ): OrdersGatewayError {
    return OrdersGatewayError.fromHttpError(error, fallbackMessage);
  }

  static fromUnknown(
    error: unknown,
    fallbackMessage = 'No fue posible completar la operación con la orden.',
  ): OrdersGatewayError {
    if (error instanceof OrdersGatewayError) {
      return error;
    }

    if (error instanceof HttpJsonError) {
      return OrdersGatewayError.fromHttpError(error, fallbackMessage);
    }

    if (error instanceof HttpNetworkError) {
      return new OrdersGatewayError(
        ORDERS_GATEWAY_ERROR_MESSAGES.network,
        'network',
        {
          cause: error,
          code: 'NETWORK_UNAVAILABLE',
        },
      );
    }

    if (isAbortError(error)) {
      return new OrdersGatewayError(
        'La solicitud fue cancelada antes de completarse.',
        'network',
        {
          cause: error,
          code: 'REQUEST_ABORTED',
        },
      );
    }

    if (error instanceof Error) {
      return new OrdersGatewayError(
        error.message || fallbackMessage,
        'network',
        {
          cause: error,
          code: 'UNEXPECTED_ERROR',
        },
      );
    }

    return new OrdersGatewayError(fallbackMessage, 'network', {
      cause: error,
      code: 'UNKNOWN_ERROR',
    });
  }

  static from(
    error: unknown,
    fallbackMessage?: string,
  ): OrdersGatewayError {
    return OrdersGatewayError.fromUnknown(error, fallbackMessage);
  }

  get kind(): OrdersGatewayErrorCategory {
    return this.category;
  }

  get statusCode(): number | undefined {
    return this.status;
  }

  get isRetryable(): boolean {
    return (
      this.category === 'network' ||
      this.category === 'storage' ||
      this.status === 408 ||
      this.status === 429
    );
  }

  get userMessage(): string {
    return messageForCategory(this.category);
  }

  getUserMessage(): string {
    return this.userMessage;
  }

  toJSON(): SerializedOrdersGatewayError {
    return {
      name: this.name,
      message: this.message,
      category: this.category,
      status: this.status ?? null,
      code: this.code ?? null,
      details: this.details,
    };
  }
}

export function isOrdersGatewayError(error: unknown): error is OrdersGatewayError {
  return error instanceof OrdersGatewayError;
}

export function toOrdersGatewayError(
  error: unknown,
  fallbackMessage?: string,
): OrdersGatewayError {
  return OrdersGatewayError.fromUnknown(error, fallbackMessage);
}

export function getOrdersGatewayErrorMessage(error: unknown): string {
  if (error instanceof OrdersGatewayError) {
    return error.userMessage;
  }

  if (isAbortError(error)) {
    return 'La solicitud fue cancelada antes de completarse.';
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return ORDERS_GATEWAY_ERROR_MESSAGES.network;
}

// === ARCHIVO: client/src/features/orders/components/CreateOrderForm.tsx ===
import type { ReactElement } from 'react';
import type { OrdersGateway } from '../domain/orders-gateway';

// Superficie de práctica: el formulario de creación de órdenes. Implementa el
// estado del formulario, la validación y el envío a través de `gateway.createOrder`.
export function CreateOrderForm({
  gateway,
}: {
  gateway: OrdersGateway;
}): ReactElement {
  throw new Error('TODO(reto): CreateOrderForm');
}

// === ARCHIVO: client/src/features/orders/components/EditOrderForm.tsx ===
import type { ReactElement } from 'react';
import type { Order } from '../domain/order.model';
import type { OrdersGateway } from '../domain/orders-gateway';

// Formulario de edición de una orden existente.
// Carga la orden por id a través del puerto OrdersGateway, permite editar
// cliente, artículos y estado, y guarda con updateOrder.
export interface EditOrderFormProps {
  readonly orderId: string;
  readonly gateway: OrdersGateway;
  readonly onSaved?: (order: Order) => void;
}

export function EditOrderForm(props: EditOrderFormProps): ReactElement {
  // TODO(reto): EditOrderForm
  throw new Error('TODO(reto): EditOrderForm');
}

// === ARCHIVO: client/src/features/orders/domain/orders-gateway.ts ===
import type { CreateOrderInput } from './create-order-input.model';
import type { Order } from './order.model';
import type { UpdateOrderInput } from './update-order-input.model';

/**
 * Puerto de salida para las operaciones de órdenes.
 *
 * Los componentes dependen de este contrato y no de fetch, de la URL base ni
 * de la forma en que el adaptador HTTP serializa los errores.
 */
export interface OrdersGateway {
  list(): Promise<Order[]>;
  create(input: CreateOrderInput): Promise<Order>;
  update(id: string, input: UpdateOrderInput): Promise<Order>;
  remove(id: string): Promise<void>;

  listOrders(): Promise<Order[]>;
  createOrder(input: CreateOrderInput): Promise<Order>;
  updateOrder(id: string, input: UpdateOrderInput): Promise<Order>;
  deleteOrder(id: string): Promise<void>;
}

export type OrdersGatewayPort = OrdersGateway;

export type ListOrdersOperation = () => Promise<Order[]>;
export type CreateOrderOperation = (input: CreateOrderInput) => Promise<Order>;
export type UpdateOrderOperation = (
  id: string,
  input: UpdateOrderInput,
) => Promise<Order>;
export type RemoveOrderOperation = (id: string) => Promise<void>;

export interface OrdersGatewayOperations {
  readonly list: ListOrdersOperation;
  readonly create: CreateOrderOperation;
  readonly update: UpdateOrderOperation;
  readonly remove: RemoveOrderOperation;
}

// === ARCHIVO: client/src/features/orders/infrastructure/http-orders.gateway.ts ===
import {
  HttpJsonClient,
  HttpJsonError,
  HttpNetworkError,
} from '../../../shared/lib/http-json-client';
import { isOrder, type Order } from '../domain/order.model';
import type { CreateOrderInput } from '../domain/create-order-input.model';
import type { UpdateOrderInput } from '../domain/update-order-input.model';
import {
  OrdersGatewayError,
  type OrdersGatewayErrorCategory,
} from '../domain/orders-gateway.error';
import type { OrdersGateway } from '../domain/orders-gateway';

const DEFAULT_API_BASE_URL = 'http://localhost:3000';
const ORDERS_PATH = '/orders';

interface ErrorDescriptor {
  readonly category: OrdersGatewayErrorCategory;
  readonly message: string;
}

function resolveBaseUrl(): string {
  const configuredBaseUrl = import.meta.env?.VITE_API_BASE_URL;

  if (typeof configuredBaseUrl === 'string' && configuredBaseUrl.trim().length > 0) {
    return configuredBaseUrl.trim().replace(/\/+$/, '');
  }

  return DEFAULT_API_BASE_URL;
}

function extractServerMessage(body: unknown): string | undefined {
  if (typeof body === 'string') {
    const trimmedBody = body.trim();
    return trimmedBody.length > 0 ? trimmedBody : undefined;
  }

  if (typeof body !== 'object' || body === null) {
    return undefined;
  }

  const record = body as Record<string, unknown>;

  for (const key of ['message', 'error', 'detail'] as const) {
    const value = record[key];

    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }

    if (Array.isArray(value)) {
      const messages = value.filter(
        (entry): entry is string => typeof entry === 'string' && entry.trim().length > 0,
      );

      if (messages.length > 0) {
        return messages.join(' ');
      }
    }
  }

  return undefined;
}

function describeHttpStatus(status: number, body: unknown): ErrorDescriptor {
  const serverMessage = extractServerMessage(body);

  if (status === 400 || status === 422) {
    return {
      category: 'validation',
      message: serverMessage ?? 'Los datos de la orden no son válidos.',
    };
  }

  if (status === 404) {
    return {
      category: 'notFound',
      message: serverMessage ?? 'La orden solicitada no existe o ya fue eliminada.',
    };
  }

  if (status === 409) {
    return {
      category: 'conflict',
      message:
        serverMessage ??
        'La orden cambió en el servidor. Recarga los datos antes de guardar tus cambios.',
    };
  }

  if (status === 408 || status === 429) {
    return {
      category: 'network',
      message:
        serverMessage ?? 'El servicio tardó demasiado en responder. Intenta nuevamente.',
    };
  }

  if (status === 503) {
    return {
      category: 'storage',
      message:
        serverMessage ??
        'El servicio de órdenes no está disponible temporalmente. Intenta nuevamente.',
    };
  }

  if (status >= 500) {
    return {
      category: 'storage',
      message:
        serverMessage ?? 'El servidor no pudo completar la operación con la orden.',
    };
  }

  return {
    category: 'validation',
    message: serverMessage ?? 'La petición de la orden fue rechazada por el servidor.',
  };
}

function normalizeOrdersGatewayError(
  error: unknown,
  fallbackMessage: string,
): OrdersGatewayError {
  if (error instanceof OrdersGatewayError) {
    return error;
  }

  if (error instanceof HttpJsonError) {
    const descriptor = describeHttpStatus(error.status, error.body);

    return new OrdersGatewayError(descriptor.message, descriptor.category, {
      status: error.status,
      details: error.body,
      cause: error,
      code: `HTTP_${error.status}`,
    });
  }

  if (error instanceof HttpNetworkError) {
    return new OrdersGatewayError(
      'No fue posible comunicarse con el servidor de órdenes. Verifica tu conexión e intenta nuevamente.',
      'network',
      {
        cause: error,
        code: 'NETWORK_ERROR',
      },
    );
  }

  if (error instanceof Error && error.name === 'AbortError') {
    return new OrdersGatewayError(
      'La petición fue cancelada antes de completarse.',
      'network',
      {
        cause: error,
        code: 'REQUEST_ABORTED',
      },
    );
  }

  return OrdersGatewayError.fromUnknown(error, fallbackMessage);
}

function parseOrder(payload: unknown, operation: string): Order {
  if (!isOrder(payload)) {
    throw new OrdersGatewayError(
      `El servidor devolvió una orden inválida al ${operation}.`,
      'storage',
      {
        details: payload,
        code: 'INVALID_ORDER_PAYLOAD',
      },
    );
  }

  return payload;
}

function parseOrderList(payload: unknown): Order[] {
  if (!Array.isArray(payload)) {
    throw new OrdersGatewayError(
      'El servidor devolvió una colección de órdenes inválida.',
      'storage',
      {
        details: payload,
        code: 'INVALID_ORDER_LIST_PAYLOAD',
      },
    );
  }

  const orders: Order[] = [];

  for (const entry of payload as unknown[]) {
    if (!isOrder(entry)) {
      throw new OrdersGatewayError(
        'El servidor devolvió una colección con órdenes inválidas.',
        'storage',
        {
          details: payload,
          code: 'INVALID_ORDER_LIST_PAYLOAD',
        },
      );
    }

    orders.push(entry);
  }

  return orders;
}

export class HttpOrdersGateway implements OrdersGateway {
  private readonly httpClient: HttpJsonClient;
  private readonly baseUrl: string;

  constructor(
    httpClient: HttpJsonClient = new HttpJsonClient(),
    baseUrl: string = resolveBaseUrl(),
  ) {
    this.httpClient = httpClient;
    this.baseUrl = baseUrl.trim().replace(/\/+$/, '') || DEFAULT_API_BASE_URL;
  }

  async list(): Promise<Order[]> {
    try {
      const payload = await this.httpClient.request<unknown, never>(
        this.collectionUrl(),
        { method: 'GET' },
      );

      return parseOrderList(payload);
    } catch (error) {
      throw normalizeOrdersGatewayError(error, 'No fue posible cargar las órdenes.');
    }
  }

  async create(input: CreateOrderInput): Promise<Order> {
    try {
      const payload = await this.httpClient.request<unknown, CreateOrderInput>(
        this.collectionUrl(),
        {
          method: 'POST',
          body: input,
        },
      );

      return parseOrder(payload, 'crear la orden');
    } catch (error) {
      throw normalizeOrdersGatewayError(error, 'No fue posible crear la orden.');
    }
  }

  async update(id: string, input: UpdateOrderInput): Promise<Order> {
    try {
      const payload = await this.httpClient.request<unknown, UpdateOrderInput>(
        this.orderUrl(id),
        {
          method: 'PUT',
          body: input,
        },
      );

      return parseOrder(payload, 'actualizar la orden');
    } catch (error) {
      throw normalizeOrdersGatewayError(error, 'No fue posible actualizar la orden.');
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.httpClient.request<void, never>(this.orderUrl(id), {
        method: 'DELETE',
      });
    } catch (error) {
      throw normalizeOrdersGatewayError(error, 'No fue posible eliminar la orden.');
    }
  }

  async listOrders(): Promise<Order[]> {
    return this.list();
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    return this.create(input);
  }

  async updateOrder(id: string, input: UpdateOrderInput): Promise<Order> {
    return this.update(id, input);
  }

  async deleteOrder(id: string): Promise<void> {
    return this.remove(id);
  }

  private collectionUrl(): string {
    return this.buildUrl(ORDERS_PATH);
  }

  private orderUrl(id: string): string {
    return this.buildUrl(`${ORDERS_PATH}/${encodeURIComponent(id)}`);
  }

  private buildUrl(path: string): string {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${this.baseUrl}${normalizedPath}`;
  }
}

export function createHttpOrdersGateway(
  httpClient?: HttpJsonClient,
  baseUrl?: string,
): HttpOrdersGateway {
  return new HttpOrdersGateway(httpClient, baseUrl);
}

// === ARCHIVO: client/src/shared/components/Button.tsx ===
import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'success'
  | 'warning'
  | 'ghost'
  | 'outline'
  | 'link';

export type ButtonSize =
  | 'sm'
  | 'md'
  | 'lg'
  | 'small'
  | 'medium'
  | 'large';

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly pending?: boolean;
  readonly isPending?: boolean;
  readonly isSubmitting?: boolean;
  readonly loading?: boolean;
  readonly isLoading?: boolean;
  readonly pendingLabel?: ReactNode;
  readonly pendingText?: ReactNode;
  readonly loadingLabel?: ReactNode;
  readonly loadingText?: ReactNode;
  readonly fullWidth?: boolean;
  readonly isFullWidth?: boolean;
  readonly isDisabled?: boolean;
  readonly showSpinner?: boolean;
  readonly label?: ReactNode;
  readonly children?: ReactNode;
}

function buildClassName(parts: readonly (string | false | undefined)[]): string {
  return parts.filter((part): part is string => Boolean(part)).join(' ');
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'md',
      type = 'button',
      pending = false,
      isPending = false,
      isSubmitting = false,
      loading = false,
      isLoading = false,
      pendingLabel,
      pendingText,
      loadingLabel,
      loadingText,
      fullWidth = false,
      isFullWidth = false,
      isDisabled = false,
      showSpinner = true,
      label,
      children,
      className,
      disabled = false,
      onClick,
      ...buttonProps
    },
    ref,
  ) {
    const isBusy =
      pending || isPending || isSubmitting || loading || isLoading;
    const isInteractionBlocked = Boolean(disabled || isDisabled || isBusy);
    const shouldFillWidth = fullWidth || isFullWidth;
    const pendingContent =
      pendingLabel ?? pendingText ?? loadingLabel ?? loadingText;
    const defaultContent = children ?? label;
    const visibleContent =
      isBusy && pendingContent !== undefined
        ? pendingContent
        : defaultContent;

    const classes = buildClassName([
      'button',
      `button--${variant}`,
      `button--${size}`,
      shouldFillWidth && 'button--full-width',
      isBusy && 'button--pending',
      isInteractionBlocked && 'button--disabled',
      className,
    ]);

    return (
      <button
        {...buttonProps}
        ref={ref}
        type={type}
        className={classes}
        disabled={isInteractionBlocked}
        aria-disabled={isInteractionBlocked || undefined}
        aria-busy={isBusy || undefined}
        data-variant={variant}
        data-size={size}
        data-pending={isBusy ? 'true' : undefined}
        onClick={(event) => {
          if (isInteractionBlocked) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }

          onClick?.(event);
        }}
      >
        {isBusy && showSpinner ? (
          <span className="button__spinner" aria-hidden="true" />
        ) : null}
        <span className="button__content">{visibleContent}</span>
      </button>
    );
  },
);

Button.displayName = 'Button';

export default Button;

// === ARCHIVO: client/src/shared/components/TextField.tsx ===
import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
} from 'react';

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id?: string;
  label: string;
  hint?: string;
  helperText?: string;
  description?: string;
  error?: string;
  errorMessage?: string;
  containerClassName?: string;
}

function joinClassNames(
  ...classNames: Array<string | false | null | undefined>
): string {
  return classNames.filter(Boolean).join(' ');
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(props, ref) {
    const {
      id,
      label,
      hint,
      helperText,
      description,
      error,
      errorMessage,
      containerClassName,
      className,
      required = false,
      disabled = false,
      'aria-describedby': externalDescribedBy,
      'aria-invalid': externalAriaInvalid,
      ...inputProps
    } = props;

    const generatedId = useId().replace(/:/g, '');
    const inputId = id && id.length > 0 ? id : `text-field-${generatedId}`;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;

    const resolvedHint = hint ?? helperText ?? description;
    const visibleHint =
      resolvedHint && resolvedHint.trim().length > 0 ? resolvedHint : undefined;
    const primaryError = error && error.trim().length > 0 ? error : undefined;
    const fallbackError =
      errorMessage && errorMessage.trim().length > 0 ? errorMessage : undefined;
    const visibleError = primaryError ?? fallbackError;
    const hasError = visibleError !== undefined;

    const describedBy = [
      externalDescribedBy,
      visibleHint ? hintId : undefined,
      visibleError ? errorId : undefined,
    ]
      .filter((value): value is string => Boolean(value && value.length > 0))
      .join(' ');

    return (
      <div
        className={joinClassNames(
          'text-field',
          hasError && 'text-field--invalid',
          disabled && 'text-field--disabled',
          containerClassName,
        )}
        data-invalid={hasError || undefined}
      >
        <label className="text-field__label" htmlFor={inputId}>
          <span>{label}</span>
          {required && (
            <span className="text-field__required" aria-hidden="true">
              {' '}
              *
            </span>
          )}
        </label>

        <input
          {...inputProps}
          ref={ref}
          id={inputId}
          className={joinClassNames('text-field__input', className)}
          required={required}
          disabled={disabled}
          aria-invalid={hasError ? true : externalAriaInvalid}
          aria-describedby={describedBy.length > 0 ? describedBy : undefined}
          aria-errormessage={hasError ? errorId : undefined}
        />

        {visibleHint && (
          <p className="text-field__hint" id={hintId}>
            {visibleHint}
          </p>
        )}

        {visibleError && (
          <p className="text-field__error" id={errorId} role="alert">
            {visibleError}
          </p>
        )}
      </div>
    );
  },
);

TextField.displayName = 'TextField';

export default TextField;

// === ARCHIVO: client/src/shared/components/StatusMessage.tsx ===
import type { ReactNode } from 'react';

export type StatusMessageVariant = 'success' | 'error';

export interface StatusMessageProps {
  variant?: StatusMessageVariant;
  tone?: StatusMessageVariant;
  type?: StatusMessageVariant;
  title?: string;
  message?: ReactNode;
  children?: ReactNode;
  className?: string;
  id?: string;
}

function joinClassNames(
  ...classNames: Array<string | false | null | undefined>
): string {
  return classNames.filter(Boolean).join(' ');
}

export function StatusMessage({
  variant = 'success',
  tone,
  type,
  title,
  message,
  children,
  className,
  id,
}: StatusMessageProps) {
  const content = children ?? message;
  const hasContent =
    content !== null && content !== undefined && content !== '';

  if (!hasContent) {
    return null;
  }

  const resolvedVariant = tone ?? type ?? variant;
  const isError = resolvedVariant === 'error';
  const resolvedTitle =
    title ?? (isError ? 'No se pudo completar la operación' : 'Operación exitosa');

  return (
    <div
      id={id}
      className={joinClassNames(
        'status-message',
        `status-message--${resolvedVariant}`,
        className,
      )}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      aria-atomic="true"
      data-variant={resolvedVariant}
    >
      <span className="status-message__icon" aria-hidden="true">
        {isError ? '!' : '✓'}
      </span>

      <div className="status-message__body">
        <p className="status-message__title">{resolvedTitle}</p>
        <div className="status-message__content">{content}</div>
      </div>
    </div>
  );
}

export default StatusMessage;

// === ARCHIVO: client/src/shared/components/ConfirmDialog.tsx ===
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import { Button } from './Button';

export interface ConfirmDialogProps {
  open?: boolean;
  isOpen?: boolean;
  title: string;
  description?: ReactNode;
  message?: ReactNode;
  children?: ReactNode;
  confirmLabel?: string;
  confirmText?: string;
  cancelLabel?: string;
  cancelText?: string;
  pendingLabel?: string;
  onConfirm: () => void;
  onCancel?: () => void;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
  isConfirming?: boolean;
  isPending?: boolean;
  isLoading?: boolean;
  loading?: boolean;
  confirmDisabled?: boolean;
  danger?: boolean;
  variant?: 'default' | 'danger';
  closeOnEscape?: boolean;
  closeOnOverlayClick?: boolean;
  className?: string;
}

const FOCUSABLE_ELEMENTS_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function joinClassNames(
  ...classNames: Array<string | false | null | undefined>
): string {
  return classNames.filter(Boolean).join(' ');
}

function keepFocusInsideDialog(event: KeyboardEvent, dialog: HTMLElement): void {
  const focusableElements = Array.from(
    dialog.querySelectorAll<HTMLElement>(FOCUSABLE_ELEMENTS_SELECTOR),
  ).filter((element) => element.getAttribute('aria-hidden') !== 'true');

  if (focusableElements.length === 0) {
    event.preventDefault();
    dialog.focus();
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];
  const activeElement = document.activeElement;
  const focusIsOutside = !dialog.contains(activeElement);

  if (event.shiftKey) {
    if (
      activeElement === firstElement ||
      activeElement === dialog ||
      focusIsOutside
    ) {
      event.preventDefault();
      lastElement.focus();
    }
    return;
  }

  if (
    activeElement === lastElement ||
    activeElement === dialog ||
    focusIsOutside
  ) {
    event.preventDefault();
    firstElement.focus();
  }
}

export function ConfirmDialog({
  open,
  isOpen,
  title,
  description,
  message,
  children,
  confirmLabel,
  confirmText,
  cancelLabel,
  cancelText,
  pendingLabel = 'Procesando…',
  onConfirm,
  onCancel,
  onClose,
  onOpenChange,
  isConfirming,
  isPending,
  isLoading,
  loading,
  confirmDisabled = false,
  danger = false,
  variant = 'default',
  closeOnEscape = true,
  closeOnOverlayClick = true,
  className,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLElement | null>(null);
  const generatedId = useId().replace(/:/g, '');
  const titleId = `confirm-dialog-title-${generatedId}`;
  const descriptionId = `confirm-dialog-description-${generatedId}`;

  const isDialogOpen = open ?? isOpen ?? false;
  const pending =
    isConfirming ?? isPending ?? isLoading ?? loading ?? false;
  const isDanger = danger || variant === 'danger';
  const resolvedConfirmLabel = confirmLabel ?? confirmText ?? 'Confirmar';
  const resolvedCancelLabel = cancelLabel ?? cancelText ?? 'Cancelar';
  const descriptionContent = children ?? description ?? message;
  const hasDescription =
    descriptionContent !== null &&
    descriptionContent !== undefined &&
    descriptionContent !== '';

  const requestClose = useCallback(() => {
    if (pending) {
      return;
    }

    if (onCancel) {
      onCancel();
    } else if (onClose) {
      onClose();
    }

    onOpenChange?.(false);
  }, [onCancel, onClose, onOpenChange, pending]);

  const handleConfirm = useCallback(() => {
    if (pending || confirmDisabled) {
      return;
    }

    onConfirm();
  }, [confirmDisabled, onConfirm, pending]);

  useEffect(() => {
    if (!isDialogOpen) {
      return undefined;
    }

    const dialog = dialogRef.current;

    if (!dialog) {
      return undefined;
    }

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousBodyOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      if (!dialog.contains(document.activeElement)) {
        dialog.focus();
      }
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousBodyOverflow;

      if (
        previouslyFocusedElement &&
        document.contains(previouslyFocusedElement)
      ) {
        previouslyFocusedElement.focus();
      }
    };
  }, [isDialogOpen]);

  useEffect(() => {
    if (!isDialogOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Esc') {
        event.preventDefault();
        event.stopPropagation();

        if (closeOnEscape) {
          requestClose();
        }
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        keepFocusInsideDialog(event, dialogRef.current);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeOnEscape, isDialogOpen, requestClose]);

  if (!isDialogOpen) {
    return null;
  }

  const handleOverlayMouseDown = (
    event: ReactMouseEvent<HTMLDivElement>,
  ) => {
    if (
      !closeOnOverlayClick ||
      event.target !== event.currentTarget
    ) {
      return;
    }

    requestClose();
  };

  return (
    <div
      className="confirm-dialog__overlay"
      onMouseDown={handleOverlayMouseDown}
      data-state={pending ? 'pending' : 'idle'}
    >
      <section
        ref={dialogRef}
        className={joinClassNames(
          'confirm-dialog',
          isDanger && 'confirm-dialog--danger',
          className,
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={hasDescription ? descriptionId : undefined}
        aria-busy={pending || undefined}
        tabIndex={-1}
      >
        <header className="confirm-dialog__header">
          <h2 className="confirm-dialog__title" id={titleId}>
            {title}
          </h2>
        </header>

        {hasDescription && (
          <div className="confirm-dialog__description" id={descriptionId}>
            {descriptionContent}
          </div>
        )}

        <p
          className="confirm-dialog__pending"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {pending ? pendingLabel : ''}
        </p>

        <footer className="confirm-dialog__actions">
          <Button
            type="button"
            className="confirm-dialog__button confirm-dialog__button--cancel"
            onClick={requestClose}
            disabled={pending}
          >
            {resolvedCancelLabel}
          </Button>

          <Button
            type="button"
            className={joinClassNames(
              'confirm-dialog__button',
              'confirm-dialog__button--confirm',
              isDanger && 'confirm-dialog__button--danger',
            )}
            onClick={handleConfirm}
            disabled={pending || confirmDisabled}
          >
            {pending ? pendingLabel : resolvedConfirmLabel}
          </Button>
        </footer>
      </section>
    </div>
  );
}

export default ConfirmDialog;

// === ARCHIVO: client/src/shared/lib/formatters.ts ===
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

// === ARCHIVO: client/src/features/orders/components/OrderFormFields.tsx ===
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

// === ARCHIVO: client/src/features/orders/components/OrdersList.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ReactElement } from 'react';

import type { Order } from '../domain/order.model';
import type { OrdersGateway } from '../domain/orders-gateway';

export interface OrdersListProps {
  readonly gateway: OrdersGateway;
  readonly refreshToken?: number;
  readonly onEditOrder?: (order: Order) => void;
  readonly onDeleted?: (orderId: string) => void;
}

export function OrdersList(_props: OrdersListProps): ReactElement {
  throw new Error('TODO(reto): OrdersList');
}

// === ARCHIVO: client/src/features/orders/components/DeleteOrderButton.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ReactElement } from 'react';

import type { Order } from '../domain/order.model';
import type { OrdersGateway } from '../domain/orders-gateway';

export interface DeleteOrderButtonProps {
  readonly order: Order;
  readonly gateway: OrdersGateway;
  readonly onDeleted?: (orderId: string) => void;
  readonly disabled?: boolean;
}

export function DeleteOrderButton(
  props: DeleteOrderButtonProps,
): ReactElement {
  throw new Error('TODO(reto): DeleteOrderButton');
}

// === ARCHIVO: infra/README.md ===
# Infraestructura de la tabla de órdenes

Este repositorio contiene un módulo de Terraform para aprovisionar la persistencia del dominio de órdenes y las configuraciones de entorno que lo consumen.

## Recursos definidos

El módulo `modules/orders-table` define:

- Una tabla de Amazon DynamoDB mediante el recurso `aws_dynamodb_table`. Sus claves, atributos, índices y demás argumentos se encuentran en `dynamodb.tf`.
- Variables de entrada en `variables.tf` para parametrizar la tabla.
- Valores de salida en `outputs.tf` para exponer los identificadores y atributos que necesiten otros módulos.
- `iam-policy.example.json` como referencia de permisos. Este archivo es únicamente un ejemplo: no crea una política IAM ni la asocia automáticamente a ningún rol o usuario.

Los archivos `versions.tf` y `providers.tf` contienen los requisitos de Terraform y la configuración del proveedor AWS.

## Estructura

```text
.
├── environments/
│   ├── dev/
│   │   ├── terraform.tfvars
│   │   └── variables.tf
│   └── local/
│       ├── main.tf
│       ├── outputs.tf
│       └── variables.tf
├── modules/
│   └── orders-table/
│       ├── dynamodb.tf
│       ├── iam-policy.example.json
│       ├── outputs.tf
│       └── variables.tf
├── providers.tf
└── versions.tf
```

- `environments/local` contiene una configuración raíz para trabajar localmente.
- `environments/dev` contiene las variables y los valores usados por el entorno de desarrollo.
- `modules/orders-table` es el módulo reutilizable; no debe ejecutarse como una configuración raíz independiente.

## Requisitos

- Terraform 1.10 o superior.
- Acceso a Internet durante `terraform init` para descargar el proveedor y resolver módulos.
- Credenciales y región de AWS configuradas si se ejecuta `plan` o `apply` contra AWS. No se deben guardar credenciales en archivos `.tf`, `.tfvars` ni en el README.

## Validación local

Ejecutar desde la raíz del repositorio:

```bash
# Comprobar el formato de todos los archivos Terraform
terraform fmt -check -recursive

# Inicializar la configuración local
terraform -chdir=environments/local init

# Validar sintaxis, referencias y tipos sin crear recursos
terraform -chdir=environments/local validate
```

Para revisar los cambios que produciría la configuración local:

```bash
terraform -chdir=environments/local plan
```

Si existen variables obligatorias sin valor predeterminado, Terraform las solicitará durante el plan o deberá recibirlas mediante `-var` o `-var-file`. Un plan contra AWS puede requerir credenciales aunque no llegue a crear recursos.

## Archivos que no se versionan

El archivo `.gitignore` del repositorio debe excluir, como mínimo:

```gitignore
.terraform/
*.tfstate
*.tfstate.*
crash.log
*.tfvars.secret
```

Los archivos de estado y los directorios `.terraform/` son artefactos locales de Terraform y no forman parte del código fuente.

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
###############################################################################
# terraform.tfvars - Entorno de desarrollo (dev)
#
# Valores de las variables para el ambiente dev.
# Uso desde environments/dev:
#   terraform init
#   terraform plan  -var-file="terraform.tfvars"
#   terraform apply -var-file="terraform.tfvars"
###############################################################################

# -----------------------------------------------------------------------------
# Configuracion general
# -----------------------------------------------------------------------------
project_name = "orders-service"
environment  = "dev"
aws_region   = "us-east-1"

# -----------------------------------------------------------------------------
# DynamoDB - tabla de ordenes
# En dev se usa facturacion bajo demanda para evitar capacidad provisionada
# ociosa; las capacidades solo aplican si billing_mode = "PROVISIONED".
# -----------------------------------------------------------------------------
table_name     = "orders-dev"
billing_mode   = "PAY_PER_REQUEST"
read_capacity  = 5
write_capacity = 5

# Protecciones basicas de datos habilitadas tambien en desarrollo.
enable_point_in_time_recovery = true
enable_encryption             = true

# -----------------------------------------------------------------------------
# Etiquetas comunes aplicadas a todos los recursos del ambiente
# -----------------------------------------------------------------------------
tags = {
  Project     = "orders-service"
  Environment = "dev"
  ManagedBy   = "Terraform"
  Owner       = "platform-team"
}

// === ARCHIVO: infra/versions.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

// === ARCHIVO: infra/providers.tf ===
provider "aws" {
  region = "us-east-1"
}

// === ARCHIVO: infra/modules/orders-table/dynamodb.tf ===
# Tabla DynamoDB que respalda el CRUD de ordenes desde la interfaz.
# El modulo concentra aqui la definicion fisica de la tabla para que los
# entornos local y dev la reutilicen sin duplicar atributos ni politicas.

resource "aws_dynamodb_table" "orders" {
  name         = var.table_name
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  # Con pago por peticion no se aprovisionan RCU/WCU: DynamoDB escala la
  # capacidad bajo demanda y solo se factura lo consumido. Es adecuado para
  # el patron de ordenes, donde la carga es variable e impredecible.

  # Solo se declara la clave de particion porque los demas atributos de la
  # orden (cliente, estado, total, fechas) son dinamicos y no forman parte
  # del esquema de la tabla. La interfaz envia "id" como identificador unico.
  attribute {
    name = "id"
    type = "S"
  }

  # Cifrado en reposo administrado por AWS. Al no indicar una KMS key propia,
  # se usa la clave administrada por el servicio para DynamoDB, suficiente
  # para proteger los datos sin gestionar rotacion de llaves en este reto.
  server_side_encryption {
    enabled = true
  }

  # La recuperacion point-in-time permite restaurar la tabla a cualquier
  # segundo de los ultimos 35 dias. Es la red de seguridad frente a borrados
  # o actualizaciones masivas accidentales hechas desde la interfaz.
  point_in_time_recovery {
    enabled = true
  }

  # Las etiquetas comunes del entorno se combinan con las de identidad del
  # recurso. El merge centraliza aqui nombre, entorno y responsable para que
  # la tabla sea localizable en Cost Explorer y en inventarios de gobierno.
  tags = merge(
    var.tags,
    {
      Name        = var.table_name
      Environment = var.environment
      ManagedBy   = "Terraform"
      Purpose     = "orders-crud"
    }
  )
}

// === ARCHIVO: infra/modules/orders-table/variables.tf ===
# Entradas del modulo de la tabla de ordenes.
# Cada entorno invoca el modulo con estos valores para mantener estados y
# configuraciones independientes sin redefinir el recurso DynamoDB.

variable "table_name" {
  type        = string
  description = "Nombre fisico de la tabla DynamoDB de ordenes. Debe ser unico por cuenta y region, y se recomienda incluir el entorno en el nombre."

  validation {
    # DynamoDB exige entre 3 y 255 caracteres y solo permite letras, numeros,
    # guion bajo, guion medio y punto. La validacion evita un apply parcial
    # por un nombre que la API rechaza despues de crear otros recursos.
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name debe tener entre 3 y 255 caracteres y solo puede contener letras, numeros, '_', '-' o '.'."
  }
}

variable "environment" {
  type        = string
  description = "Nombre logico del entorno que consume la tabla (local, dev o prod). Se usa en etiquetas y validaciones, no para seleccionar endpoints."

  validation {
    condition     = contains(["local", "dev", "prod"], var.environment)
    error_message = "environment debe ser uno de: local, dev o prod."
  }
}

variable "tags" {
  type        = map(string)
  default     = {}
  description = "Mapa de etiquetas comunes del entorno. El modulo las fusiona con las etiquetas propias de la tabla de ordenes; las claves Name, Environment, ManagedBy y Purpose se calculan en el modulo."

  validation {
    # Las claves y valores vacios generan ruido en reportes de costos. Se
    # valida aqui para que el error aparezca en plan y no al aplicar tags.
    condition     = alltrue([for key, value in var.tags : length(trimspace(key)) > 0 && length(trimspace(value)) > 0])
    error_message = "Todas las etiquetas deben tener clave y valor no vacios."
  }
}

// === ARCHIVO: infra/modules/orders-table/outputs.tf ===
# Salidas del modulo para conectar la tabla con el resto de la solucion.
# Los entornos local y dev reexportan estos valores y la API los consume
# como configuracion, sin conocer el nombre fisico del recurso.

output "table_name" {
  description = "Nombre de la tabla DynamoDB de ordenes. La aplicacion lo usa como destino de las operaciones CRUD y como variable de entorno de configuracion."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN completo de la tabla. La politica IAM de minimo privilegio debe reemplazar su marcador de posicion por este valor para acotar los permisos de la API a esta tabla."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador del recurso en Terraform, equivalente al nombre de la tabla. Sirve para componer referencias, dependencias y comandos de verificacion posteriores al apply."
  value       = aws_dynamodb_table.orders.id
}

// === ARCHIVO: infra/modules/orders-table/iam-policy.example.json ===
{
  "_comment": "Politica IAM de ejemplo para la API de ordenes. NO se aplica automaticamente con Terraform: es una plantilla de minimo privilegio que el entorno de AWS debe adjuntar al rol o usuario que ejecuta la API. Las claves que empiezan por '_' son comentarios; eliminarlas antes de pegar el documento en la consola de IAM o en aws iam put-user-policy.",
  "_usage": "Reemplazar el marcador <ORDERS_TABLE_ARN> por el ARN real de aws_dynamodb_table.orders expuesto como output 'table_arn' del modulo modules/orders-table (por ejemplo, el output de module.orders_table.table_arn que consumen environments/local y environments/dev). No usar '*' como Resource ni ampliar Actions a dynamodb:*: la API solo necesita estas cinco operaciones sobre esta tabla.",
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "OrdersTableItemOperations",
      "_comment": "CRUD por clave primaria: crear y reemplazar una orden con PutItem, leerla con GetItem, modificar sus campos con UpdateItem y borrarla con DeleteItem. Todas exigen conocer la clave 'id' y quedan acotadas al ARN de la tabla de ordenes.",
      "Effect": "Allow",
      "Action": [
        "dynamodb:GetItem",
        "dynamodb:PutItem",
        "dynamodb:UpdateItem",
        "dynamodb:DeleteItem"
      ],
      "Resource": "<ORDERS_TABLE_ARN>"
    },
    {
      "Sid": "OrdersTableScanForInterfaceListing",
      "_comment": "Scan se concede aparte porque recorre la tabla y es la operacion mas costosa. Solo se permite para el listado de la interfaz y con proyeccion de atributos: la peticion debe usar Select=SPECIFIC_ATTRIBUTES y limitarse a los atributos de orden que la UI muestra, evitando exponer datos que la pantalla no necesita.",
      "Effect": "Allow",
      "Action": [
        "dynamodb:Scan"
      ],
      "Resource": "<ORDERS_TABLE_ARN>",
      "Condition": {
        "StringEquals": {
          "dynamodb:Select": "SPECIFIC_ATTRIBUTES"
        },
        "ForAllValues:StringEquals": {
          "dynamodb:Attributes": [
            "id",
            "customerName",
            "status",
            "total",
            "createdAt"
          ]
        }
      }
    }
  ]
}

// === ARCHIVO: infra/environments/local/main.tf ===
# Entorno local de la solucion de ordenes.
# Este directorio es una raiz Terraform independiente: mantiene su propio
# estado y configura un proveedor AWS que dirige unicamente DynamoDB al
# emulador expuesto en http://localhost:8000.

locals {
  environment = "local"

  common_tags = merge(
    var.tags,
    {
      Environment = local.environment
      ManagedBy   = "terraform"
    }
  )
}

# Se usa un alias para no interferir con la configuracion AWS por defecto
# que pueda aportar el scaffold. El modulo recibe explicitamente este
# proveedor, por lo que la tabla jamas se crea en una cuenta AWS real.
#
# Las credenciales se resuelven fuera del codigo mediante la cadena estandar
# del AWS Provider (variables de entorno, perfil compartido o rol). Para el
# emulador local pueden utilizarse credenciales ficticias exportadas en la
# shell; no se escriben secretos en ningun archivo Terraform.
provider "aws" {
  alias  = "local"
  region = var.aws_region

  skip_credentials_validation = true
  skip_metadata_api_check     = true
  skip_requesting_account_id  = true

  endpoints {
    dynamodb = var.dynamodb_endpoint
  }

  default_tags {
    tags = local.common_tags
  }
}

# La definicion fisica de aws_dynamodb_table.orders permanece encapsulada en
# el modulo reutilizable. Aqui solo se suministran los valores del entorno,
# evitando duplicar atributos, politicas de recuperacion o configuracion de
# cifrado entre local, dev y otros entornos futuros.
module "orders_table" {
  source = "../../modules/orders-table"

  providers = {
    aws = aws.local
  }

  table_name  = var.table_name
  environment = local.environment
  tags        = local.common_tags
}

// === ARCHIVO: infra/environments/local/variables.tf ===
# Variables del entorno local. Los valores por defecto permiten ejecutar
# terraform init, plan y apply sin archivos tfvars adicionales cuando el
# emulador de DynamoDB escucha en el puerto estandar 8000.

variable "aws_region" {
  type        = string
  description = "Region AWS utilizada para firmar las peticiones contra DynamoDB local. No implica que se contacte a AWS: el endpoint de DynamoDB se reemplaza por el emulador."
  default     = "us-east-1"

  validation {
    condition     = can(regex("^[a-z]{2}(-gov)?-[a-z]+-[0-9]$", var.aws_region))
    error_message = "aws_region debe tener el formato de una region AWS valida, por ejemplo us-east-1."
  }
}

variable "dynamodb_endpoint" {
  type        = string
  description = "Endpoint exclusivo del emulador local de DynamoDB. El valor se restringe para impedir que un apply del entorno local termine modificando tablas remotas."
  default     = "http://localhost:8000"

  validation {
    condition     = var.dynamodb_endpoint == "http://localhost:8000"
    error_message = "El entorno local solo permite dynamodb_endpoint = \"http://localhost:8000\"."
  }
}

variable "table_name" {
  type        = string
  description = "Nombre de la tabla de ordenes en el emulador. Incluye el sufijo local para que la configuracion de la API y los datos de pruebas no se confundan con los de otros entornos."
  default     = "orders-local"

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name debe tener entre 3 y 255 caracteres y solo puede contener letras, numeros, '_', '-' o '.'."
  }
}

variable "tags" {
  type        = map(string)
  description = "Etiquetas base del entorno local. Aunque DynamoDB local no las usa para facturacion, se conservan para ejercitar el mismo contrato de etiquetado que consumiran los entornos desplegados en AWS."

  default = {
    Project     = "orders-crud"
    Environment = "local"
    ManagedBy   = "terraform"
    Purpose     = "local-development"
  }

  validation {
    condition     = alltrue([for key, value in var.tags : length(trimspace(key)) > 0 && length(trimspace(value)) > 0])
    error_message = "Todas las etiquetas deben tener una clave y un valor no vacios."
  }
}

// === ARCHIVO: infra/environments/local/outputs.tf ===
# Salidas del entorno local. La aplicacion no necesita conocer el recurso
# aws_dynamodb_table.orders directamente: consume el nombre publicado por el
# modulo y lo recibe mediante la variable de entorno ORDERS_TABLE_NAME.

output "orders_table_name" {
  description = "Nombre fisico de la tabla de ordenes creada en DynamoDB local. Es la salida principal para configurar ORDERS_TABLE_NAME en la API o en el frontend mediante su capa de acceso correspondiente."
  value       = module.orders_table.table_name
}

output "orders_table_arn" {
  description = "ARN de la tabla local calculado por el proveedor. Permite verificar el resultado del modulo y mantiene la misma superficie de salida que los entornos desplegados en AWS."
  value       = module.orders_table.table_arn
}

output "orders_table_id" {
  description = "Identificador Terraform de la tabla. Resulta util para comprobaciones posteriores al apply y para diagnosticar si el estado local apunta al recurso esperado."
  value       = module.orders_table.table_id
}

# Despues de aplicar se puede obtener el nombre sin comillas con:
#
#   terraform output -raw orders_table_name
#
# Ese valor debe copiarse a ORDERS_TABLE_NAME antes de ejecutar la solucion.
# Si cambia var.table_name, Terraform actualiza esta salida en el siguiente
# apply y la configuracion debe volver a sincronizarse.

// === ARCHIVO: infra/environments/dev/variables.tf ===
# Entradas del entorno dev. La tabla se define una sola vez en
# modules/orders-table; este archivo solo fija los valores propios del
# despliegue de desarrollo y evita mezclar su estado con local o prod.

variable "region" {
  type        = string
  description = "Region de AWS para el entorno dev. Se usan endpoints regionales normales de AWS; no se configura LocalStack ni un endpoint local."
  default     = "us-east-1"
  nullable    = false

  validation {
    condition     = can(regex("^[a-z]{2}(-[a-z]+)+-[0-9]$", var.region))
    error_message = "region debe tener un formato valido de AWS, por ejemplo us-east-1, us-west-2 o eu-west-1."
  }
}

variable "table_name" {
  type        = string
  description = "Nombre fisico de la tabla DynamoDB de ordenes en dev. El sufijo permite distinguirla de tablas equivalentes de otros entornos dentro de la misma cuenta y region."
  default     = "orders-dev"
  nullable    = false

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name debe tener entre 3 y 255 caracteres y solo puede contener letras, numeros, '_', '-' o '.'."
  }
}

variable "environment" {
  type        = string
  description = "Identificador logico que el modulo incorpora a las etiquetas de la tabla. Se restringe a dev para que este directorio no pueda desplegar recursos identificados como local o prod."
  default     = "dev"
  nullable    = false

  validation {
    condition     = var.environment == "dev"
    error_message = "El entorno dev debe usar exactamente el valor 'dev'."
  }
}

variable "tags" {
  type        = map(string)
  description = "Etiquetas comunes para los recursos de desarrollo. Se combinan con las etiquetas calculadas por el modulo, como Name, Environment, ManagedBy y Purpose, para facilitar inventario y analisis de costos."
  default = {
    Project            = "orders-crud"
    Owner              = "platform-engineering"
    CostCenter         = "engineering"
    DataClassification = "internal"
  }
  nullable = false

  validation {
    condition     = length(var.tags) > 0 && alltrue([for key, value in var.tags : length(trimspace(key)) > 0 && length(trimspace(value)) > 0])
    error_message = "tags debe contener al menos una etiqueta y todas sus claves y valores deben ser cadenas no vacias."
  }
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `orders` (pk `id`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "orders" "id"

```
