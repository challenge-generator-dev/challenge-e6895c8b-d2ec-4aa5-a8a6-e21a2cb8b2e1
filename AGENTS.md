# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de operaciones CRUD de ordenes en DynamoDB desde la interfaz**.

| | |
|---|---|
| Tema | Persistir ordenes en DynamoDB desde la interfaz |
| Nivel | advanced-l2 |
| Chapter | Frontend |
| Especialidad | Node |
| Stack | TypeScript / NestJS 11 |
| Patron arquitectonico | Arquitectura hexagonal por feature: dominio y casos de uso independientes, puerto OrdersRepository, adaptador de salida DynamoDB y adaptador de entrada HTTP REST. |
| Tiempo estimado | 10 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `modulo raiz de Nest`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1188.0
- @aws-sdk/lib-dynamodb 3.1188.0
- @nestjs/common 10.4.22
- @nestjs/core 10.4.22
- @nestjs/platform-express 10.4.22
- class-transformer 0.5.1
- class-validator 0.15.1
- dotenv 18.0.10
- express 5.3.0
- reflect-metadata 0.2.2
- rxjs 7.8.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=environments/local validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=environments/local validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial del proyecto**: Proyecto React configurado con acceso a DynamoDB y Terraform configurado para versionar la infraestructura.
- **Fase 2 — Implementación de la creación de ordenes**: Funcionalidad para crear nuevas ordenes en DynamoDB desde la interfaz de usuario.
- **Fase 3 — Implementación de la lectura de ordenes**: Funcionalidad para leer ordenes existentes en DynamoDB desde la interfaz de usuario.
- **Fase 4 — Implementación de la actualización de ordenes**: Funcionalidad para actualizar ordenes existentes en DynamoDB desde la interfaz de usuario.
- **Fase 5 — Implementación de la eliminación de ordenes**: Funcionalidad para eliminar ordenes existentes en DynamoDB desde la interfaz de usuario.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `api/src/infrastructure/persistence/dynamodb/dynamo-orders.repository.ts` — La pieza p1 (Adaptación de persistencia, paginación y mapeo de errores de DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/application/use-cases/create-order.use-case.ts` — La pieza p2 (Validación y orquestación de un caso de uso de creación, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/application/use-cases/list-orders.use-case.ts` — La pieza p4 (Consulta de órdenes y preservación de errores de lectura, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/application/use-cases/update-order.use-case.ts` — La pieza p6 (Actualización parcial con protección de invariantes, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/application/use-cases/delete-order.use-case.ts` — La pieza p8 (Eliminación segura y comprobación de existencia, fase f5) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/components/CreateOrderForm.tsx` — La pieza p3 (Manejo de formularios React y estados de envío y error, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/components/OrdersList.tsx` — La pieza p5 (Renderizado de colecciones y estados asíncronos en React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/components/EditOrderForm.tsx` — La pieza p7 (Edición controlada y manejo de conflictos en React, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/components/DeleteOrderButton.tsx` — La pieza p9 (Confirmación de acciones destructivas y consistencia visual, fase f5) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial del proyecto | Adaptación de persistencia, paginación y mapeo de errores de DynamoDB | `api/src/infrastructure/persistence/dynamodb/dynamo-orders.repository.ts:DynamoOrdersRepository` | El adaptador obtiene el nombre de la tabla desde la configuración y no contiene credenciales embebidas.; Las operaciones de persistencia usan claves consistentes y traducen duplicidad e indisponibilidad a errores de aplicación.; La configuración de Terraform queda versionada y es comprobable estáticamente. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de la creación de ordenes | Validación y orquestación de un caso de uso de creación | `api/src/application/use-cases/create-order.use-case.ts:CreateOrder` | Una orden válida se envía una sola vez, se persiste y produce una confirmación visible.; Una entrada inválida no llega al repositorio.; Un fallo de creación muestra un error y conserva los datos diligenciados. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de la creación de ordenes | Manejo de formularios React y estados de envío y error | — | Una orden válida se envía una sola vez, se persiste y produce una confirmación visible.; Una entrada inválida no llega al repositorio.; Un fallo de creación muestra un error y conserva los datos diligenciados. | — | — |
| f3 — Implementación de la lectura de ordenes | Consulta de órdenes y preservación de errores de lectura | `api/src/application/use-cases/list-orders.use-case.ts:ListOrders` | La interfaz presenta las ordenes devueltas por la pasarela sin perder su orden.; La capa de aplicación no convierte un fallo de almacenamiento en una lista vacía exitosa.; La interfaz ofrece reintento cuando la lectura falla. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Implementación de la lectura de ordenes | Renderizado de colecciones y estados asíncronos en React | — | La interfaz presenta las ordenes devueltas por la pasarela sin perder su orden.; La capa de aplicación no convierte un fallo de almacenamiento en una lista vacía exitosa.; La interfaz ofrece reintento cuando la lectura falla. | — | — |
| f4 — Implementación de la actualización de ordenes | Actualización parcial con protección de invariantes | `api/src/application/use-cases/update-order.use-case.ts:UpdateOrder` | Una actualización válida conserva la identidad y los datos inmutables de la orden.; Una orden inexistente produce un error y no ejecuta una escritura.; Un conflicto de actualización no se presenta como éxito ni borra la edición del usuario. | `api/src/acceptance/f4.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f4.test.ts` |
| f4 — Implementación de la actualización de ordenes | Edición controlada y manejo de conflictos en React | — | Una actualización válida conserva la identidad y los datos inmutables de la orden.; Una orden inexistente produce un error y no ejecuta una escritura.; Un conflicto de actualización no se presenta como éxito ni borra la edición del usuario. | — | — |
| f5 — Implementación de la eliminación de ordenes | Eliminación segura y comprobación de existencia | `api/src/application/use-cases/delete-order.use-case.ts:DeleteOrder` | La eliminación exige confirmación y retira la orden solamente después de una respuesta exitosa.; Una orden inexistente no produce una confirmación de borrado.; Un fallo de la pasarela muestra un error y mantiene visible la orden. | `api/src/acceptance/f5.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f5.test.ts` |
| f5 — Implementación de la eliminación de ordenes | Confirmación de acciones destructivas y consistencia visual | — | La eliminación exige confirmación y retira la orden solamente después de una respuesta exitosa.; Una orden inexistente no produce una confirmación de borrado.; Un fallo de la pasarela muestra un error y mantiene visible la orden. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Boilerplate del stack (1)

Sin esto el proyecto no compila ni arranca. **Es tu trabajo crearlo**, y no toca nada de lo pedagogico: es andamiaje del stack.

- [ ] **client/src/main.tsx** — Sin main.tsx no hay entry point que monte el arbol de React y el bundle no tiene raiz.

### 2. Archivos que la arquitectura declara (2 de 57)

La propuesta arquitectonica del reto los lista y no llegaron al repo. Crealos con implementacion real, respetando la capa en la que viven:

- [ ] `api/src/domain/models/create-order-input.model.ts`
- [ ] `api/src/domain/errors/orders-storage.error.ts`

### Presentes (66)

- `api/package.json`
- `api/tsconfig.json`
- `api/src/infrastructure/persistence/dynamodb/dynamo-orders.repository.ts`
- `api/src/application/use-cases/create-order.use-case.ts`
- `api/src/application/use-cases/list-orders.use-case.ts`
- `api/src/application/use-cases/update-order.use-case.ts`
- `api/src/application/use-cases/delete-order.use-case.ts`
- `api/src/acceptance/f1.test.ts`
- `api/src/acceptance/f2.test.ts`
- `api/src/acceptance/f3.test.ts`
- `api/src/acceptance/f4.test.ts`
- `api/src/acceptance/f5.test.ts`
- `api/src/interfaces/http/dto/order-item.request.ts`
- `api/src/interfaces/http/dto/create-order.request.ts`
- `api/src/interfaces/http/dto/update-order.request.ts`
- `api/src/interfaces/http/dto/order.response.ts`
- `api/src/interfaces/http/presenters/order.presenter.ts`
- `api/src/interfaces/http/orders.controller.ts`
- `api/src/infrastructure/config/app-environment.ts`
- `api/src/infrastructure/aws/dynamodb-client.provider.ts`
- `api/src/interfaces/http/filters/order-exception.filter.ts`
- `api/src/main.ts`
- `api/src/app.module.ts`
- `api/src/orders.module.ts`
- `api/src/domain/models/order.model.ts`
- `api/src/domain/models/order-key.model.ts`
- `api/src/domain/ports/orders.repository.ts`
- `api/src/domain/models/update-order-input.model.ts`
- `client/package.json`
- `client/tsconfig.json`
- `client/vite.config.ts`
- `client/index.html`
- `client/src/vite-env.d.ts`
- `client/src/shared/config/api-config.ts`
- `client/src/shared/lib/http-json-client.ts`
- `client/src/features/orders/domain/order.model.ts`
- `client/src/features/orders/domain/create-order-input.model.ts`
- `client/src/features/orders/domain/update-order-input.model.ts`
- `client/src/features/orders/domain/orders-gateway.error.ts`
- `client/src/features/orders/components/CreateOrderForm.tsx`
- `client/src/features/orders/components/EditOrderForm.tsx`
- `client/src/features/orders/domain/orders-gateway.ts`
- `client/src/features/orders/infrastructure/http-orders.gateway.ts`
- `client/src/shared/components/Button.tsx`
- `client/src/shared/components/TextField.tsx`
- `client/src/shared/components/StatusMessage.tsx`
- `client/src/shared/components/ConfirmDialog.tsx`
- `client/src/shared/lib/formatters.ts`
- `client/src/features/orders/components/OrderFormFields.tsx`
- `client/src/features/orders/components/OrdersList.tsx`
- `client/src/features/orders/components/DeleteOrderButton.tsx`
- `infra/README.md`
- `infra/environments/dev/terraform.tfvars`
- `infra/versions.tf`
- `infra/providers.tf`
- `infra/modules/orders-table/dynamodb.tf`
- `infra/modules/orders-table/variables.tf`
- `infra/modules/orders-table/outputs.tf`
- `infra/modules/orders-table/iam-policy.example.json`
- `infra/environments/local/main.tf`
- `infra/environments/local/variables.tf`
- `infra/environments/local/outputs.tf`
- `infra/environments/dev/variables.tf`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `api` (presente)
- `api/src/domain/models` (presente)
- `api/src/domain/ports` (presente)
- `api/src/domain/errors` (ausente)
- `api/src/application/use-cases` (presente)
- `api/src/infrastructure/config` (presente)
- `api/src/infrastructure/aws` (presente)
- `api/src/infrastructure/persistence/dynamodb` (presente)
- `api/src/interfaces/http/dto` (presente)
- `api/src/interfaces/http/filters` (presente)
- `api/src/interfaces/http/presenters` (presente)
- `api/src/interfaces/http` (presente)
- `client` (presente)
- `client/src/app/layout` (ausente)
- `client/src/app` (ausente)
- `client/src/features/orders/domain` (presente)
- `client/src/features/orders/infrastructure` (presente)
- `client/src/features/orders/components` (presente)
- `client/src/features/orders/pages` (ausente)
- `client/src/features/orders/styles` (ausente)
- `client/src/shared/components` (presente)
- `client/src/shared/config` (presente)
- `client/src/shared/lib` (presente)
- `client/src/styles` (ausente)
- `infra` (presente)
- `infra/modules/orders-table` (presente)
- `infra/environments/local` (presente)
- `infra/environments/dev` (presente)

## Verificacion

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=environments/local validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Arquitectura hexagonal por feature: dominio y casos de uso independientes, puerto OrdersRepository, adaptador de salida DynamoDB y adaptador de entrada HTTP REST.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2
- Brecha que el reto ataca: CRUD de ordenes en DynamoDB desde la interfaz
- Mision: Gestionar ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
