# Implementación de operaciones CRUD de ordenes en DynamoDB desde la interfaz

El sistema debe permitir a los usuarios gestionar ordenes a través de una interfaz de usuario construida en React. Las ordenes se persistirán en una base de datos DynamoDB. El objetivo es implementar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) para las ordenes y versionar la infraestructura utilizando Terraform.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Persistir ordenes en DynamoDB desde la interfaz |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 10 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=environments/local validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=environments/local validate && terraform -chdir=modules/orders-table validate) && docker compose config -q`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial del proyecto

**Objetivo:** Configurar el proyecto con las tecnologías necesarias para implementar las operaciones CRUD.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configurar el proyecto React para la interfaz de usuario.
- Configurar el acceso a DynamoDB desde el servidor.
- Configurar Terraform para versionar la infraestructura.

**Entregable:** Proyecto React configurado con acceso a DynamoDB y Terraform configurado para versionar la infraestructura.

<details>
<summary>Pistas de conocimiento</summary>

- Uso de Terraform para versionar la infraestructura.
- Configuración de acceso a DynamoDB desde el servidor.

</details>

### Fase 2: Implementación de la creación de ordenes

**Objetivo:** Implementar la funcionalidad para crear nuevas ordenes en DynamoDB desde la interfaz.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Crear un formulario en la interfaz de usuario para capturar los detalles de la orden.
- Implementar la lógica del servidor para persistir la orden en DynamoDB.
- Asegurar que la orden creada se refleje correctamente en la interfaz de usuario.

**Entregable:** Funcionalidad para crear nuevas ordenes en DynamoDB desde la interfaz de usuario.

<details>
<summary>Pistas de conocimiento</summary>

- Uso de React para crear formularios.
- Lógica del servidor para persistir datos en DynamoDB.

</details>

### Fase 3: Implementación de la lectura de ordenes

**Objetivo:** Implementar la funcionalidad para leer ordenes existentes en DynamoDB desde la interfaz.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Implementar la lógica del servidor para recuperar ordenes de DynamoDB.
- Mostrar las ordenes recuperadas en la interfaz de usuario.
- Asegurar que la lista de ordenes se actualice correctamente cuando se crean o eliminan ordenes.

**Entregable:** Funcionalidad para leer ordenes existentes en DynamoDB desde la interfaz de usuario.

<details>
<summary>Pistas de conocimiento</summary>

- Lógica del servidor para recuperar datos de DynamoDB.
- Manejo de estados en React para mostrar listas de datos.

</details>

### Fase 4: Implementación de la actualización de ordenes

**Objetivo:** Implementar la funcionalidad para actualizar ordenes existentes en DynamoDB desde la interfaz.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Crear un formulario en la interfaz de usuario para editar los detalles de la orden.
- Implementar la lógica del servidor para actualizar la orden en DynamoDB.
- Asegurar que la orden actualizada se refleje correctamente en la interfaz de usuario.

**Entregable:** Funcionalidad para actualizar ordenes existentes en DynamoDB desde la interfaz de usuario.

<details>
<summary>Pistas de conocimiento</summary>

- Uso de React para crear formularios de edición.
- Lógica del servidor para actualizar datos en DynamoDB.

</details>

### Fase 5: Implementación de la eliminación de ordenes

**Objetivo:** Implementar la funcionalidad para eliminar ordenes existentes en DynamoDB desde la interfaz.

**Tiempo estimado:** 1 hora

**Instrucciones:**

- Implementar la lógica del servidor para eliminar la orden en DynamoDB.
- Asegurar que la orden eliminada se refleje correctamente en la interfaz de usuario.
- Implementar confirmación de eliminación para evitar eliminaciones accidentales.

**Entregable:** Funcionalidad para eliminar ordenes existentes en DynamoDB desde la interfaz de usuario.

<details>
<summary>Pistas de conocimiento</summary>

- Lógica del servidor para eliminar datos en DynamoDB.
- Manejo de confirmaciones en React.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y cómo se aplican en este reto?
- **paraQueSirve**: ¿Para qué sirve versionar la infraestructura utilizando Terraform en este reto?
- **comoSeUsa**: ¿Cómo se usa React para crear formularios en este reto?
- **erroresComunes**: ¿Cuáles son los errores comunes al persistir datos en DynamoDB y cómo se manejan en este reto?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de las operaciones CRUD en este reto?

## Criterios de Evaluacion

- Configuración inicial del proyecto con React, DynamoDB y Terraform.
- Implementación de la creación de ordenes en DynamoDB desde la interfaz.
- Implementación de la lectura de ordenes en DynamoDB desde la interfaz.
- Implementación de la actualización de ordenes en DynamoDB desde la interfaz.
- Implementación de la eliminación de ordenes en DynamoDB desde la interfaz.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=environments/local init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=environments/local validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
