# Implementación de operaciones CRUD de ordenes en DynamoDB

El sistema debe permitir la gestión de órdenes a través de una interfaz de usuario construida en React, persistiendo los datos en DynamoDB. Las órdenes tienen atributos como ID, descripción, estado y fecha de creación. El sistema debe manejar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre las órdenes y versionar la infraestructura utilizando Terraform.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Persistir ordenes en DynamoDB desde la interfaz |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 10 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/dynamodb-orders init -backend=false && terraform -chdir=modules/orders-api-iam init -backend=false && terraform validate && terraform -chdir=modules/dynamodb-orders validate && terraform -chdir=modules/orders-api-iam validate) && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.
- Ten presente que las pruebas de aceptación fallan hasta que resuelvas la práctica de cada fase: es el estado esperado al empezar. El comando de verificación de esta fase solo comprueba instalación, compilación y validación de configuración; no ejecuta las pruebas de aceptación.

**Entregable:** Ejecuta `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/dynamodb-orders init -backend=false && terraform -chdir=modules/orders-api-iam init -backend=false && terraform validate && terraform -chdir=modules/dynamodb-orders validate && terraform -chdir=modules/orders-api-iam validate) && docker compose config -q`; si falla, revisa el mensaje antes de tocar código. Las pruebas de aceptación de cada fase fallarán hasta que resuelvas la práctica correspondiente.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y persistencia de órdenes

**Objetivo:** Configurar el entorno de desarrollo y permitir la creación y persistencia de órdenes en DynamoDB.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Configura el entorno de desarrollo utilizando Terraform para versionar la infraestructura.
- Implementa la funcionalidad para crear y persistir una nueva orden en DynamoDB desde la interfaz de usuario.
- Verifica que la orden creada se almacene correctamente en DynamoDB.

**Entregable:** Entorno de desarrollo configurado y funcionalidad para crear y persistir órdenes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Terraform para gestionar la infraestructura como código.
- Implementa la lógica de negocio en el servidor para interactuar con DynamoDB.

</details>

### Fase 2: Lectura y actualización de órdenes

**Objetivo:** Implementar la funcionalidad para leer y actualizar órdenes en DynamoDB.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa la funcionalidad para leer una orden específica de DynamoDB y mostrarla en la interfaz de usuario.
- Agrega la funcionalidad para actualizar una orden existente en DynamoDB desde la interfaz de usuario.
- Verifica que la orden actualizada se refleje correctamente en DynamoDB y en la interfaz de usuario.

**Entregable:** Funcionalidad para leer y actualizar órdenes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza los métodos adecuados de DynamoDB para leer y actualizar datos.
- Implementa la lógica necesaria en el servidor para manejar las solicitudes de lectura y actualización.

</details>

### Fase 3: Eliminación de órdenes y manejo de errores

**Objetivo:** Implementar la funcionalidad para eliminar órdenes y manejar errores en el proceso.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Implementa la funcionalidad para eliminar una orden de DynamoDB desde la interfaz de usuario.
- Agrega manejo de errores para las operaciones CRUD, mostrando mensajes de error adecuados en la interfaz de usuario.
- Verifica que la orden eliminada ya no esté disponible en DynamoDB y que los errores se manejen correctamente.

**Entregable:** Funcionalidad para eliminar órdenes y manejo de errores en las operaciones CRUD.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza los métodos adecuados de DynamoDB para eliminar datos.
- Implementa la lógica necesaria en el servidor para manejar los errores y enviar mensajes de error a la interfaz de usuario.

</details>

### Fase 4: Versionado de la infraestructura y decisiones de diseño

**Objetivo:** Versionar la infraestructura utilizando Terraform y tomar decisiones de diseño informadas.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Mantener la configuración de infraestructura en el componente infra de apoyo, sin convertir sus recursos en piezas: debe declarar la tabla, su clave orderId, capacidad e índices coherentes con los accesos ejercitados por p2, p5 y p8.
- Validar formato y configuración con Terraform y un proveedor local o simulado, sin credenciales reales; esta evidencia complementa, pero no sustituye, la práctica de p10 en api.
- Vincular el registro de decisión con OrderReadConsistencyPolicy: comparar consistencia fuerte y eventual, explicar costo, latencia, riesgo de datos obsoletos, alternativa descartada y estrategia de reversa.
- La prueba de aceptación de la fase es la suite de p10, incluidos los casos 'Elige lectura fuerte después de escribir' y 'Rechaza un modo de consistencia desconocido'.

**Entregable:** Configuración Terraform validable para la persistencia, registro de la decisión de consistencia y una política ejecutable en el componente api que documenta y prueba esa decisión.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Terraform para versionar la configuración de la infraestructura.
- Documenta las decisiones de diseño de manera clara y concisa, incluyendo los trade-offs considerados y la justificación de la decisión tomada.

</details>

## Dimensiones Evaluadas

- **queEs**: En fase 1, ¿qué es lo que configuras y persistes en DynamoDB?
- **paraQueSirve**: En fase 2, ¿para qué sirve la funcionalidad de lectura y actualización de órdenes?
- **comoSeUsa**: En fase 3, ¿cómo se usa la funcionalidad de eliminación de órdenes y manejo de errores?
- **erroresComunes**: En fase 3, ¿qué errores comunes pueden surgir durante las operaciones CRUD y cómo se manejan?
- **queDecisionesImplica**: En fase 4, ¿qué decisiones de diseño controversiales se tomaron durante el desarrollo del reto y por qué?

## Criterios de Evaluacion

- Configuración inicial y persistencia de órdenes en DynamoDB.
- Funcionalidad para leer y actualizar órdenes en DynamoDB.
- Funcionalidad para eliminar órdenes y manejo de errores en las operaciones CRUD.
- Infraestructura versionada utilizando Terraform y documentación de una decisión de diseño controversial.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y ejecutar el comando de verificación (instalación, compilación y validación de configuración). Las pruebas de aceptacion fallan hasta que resuelvas la práctica de cada fase: es el estado esperado al empezar, porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y persistencia de órdenes | Validación y construcción de agregados antes de persistir | `api/src/application/orders/create-order.service.ts:CreateOrderService` | La interfaz permite crear una orden válida y DynamoDB conserva sus datos, identidad y estado inicial.; Las entradas inválidas se rechazan antes de escribir y los fallos de persistencia no se presentan como éxitos.; La configuración del entorno y del cliente de datos está externalizada y no contiene credenciales reales. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y persistencia de órdenes | Persistencia condicional y mapeo de errores de DynamoDB | `api/src/infrastructure/dynamodb/dynamo-order-writer.ts:DynamoOrderWriter` | La interfaz permite crear una orden válida y DynamoDB conserva sus datos, identidad y estado inicial.; Las entradas inválidas se rechazan antes de escribir y los fallos de persistencia no se presentan como éxitos.; La configuración del entorno y del cliente de datos está externalizada y no contiene credenciales reales. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y persistencia de órdenes | Formularios React resilientes y consumo de puertos de API | `client/src/features/orders/components/CreateOrderForm.tsx:CreateOrderForm` | La interfaz permite crear una orden válida y DynamoDB conserva sus datos, identidad y estado inicial.; Las entradas inválidas se rechazan antes de escribir y los fallos de persistencia no se presentan como éxitos.; La configuración del entorno y del cliente de datos está externalizada y no contiene credenciales reales. | — | — |
| f2 — Lectura y actualización de órdenes | Reglas de actualización y concurrencia optimista | `api/src/application/orders/order-editor.service.ts:OrderEditor` | La interfaz recupera una orden existente y permite actualizar sus campos modificables.; Una actualización válida incrementa la versión y solo se confirma después de persistirse.; Las órdenes inexistentes, los estados no modificables y las versiones obsoletas producen errores explícitos sin sobrescrituras.; Los fallos de lectura o escritura de DynamoDB se muestran como errores recuperables y no como datos vacíos o éxitos. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Lectura y actualización condicional en DynamoDB | `api/src/infrastructure/dynamodb/dynamo-order-edit-store.ts:DynamoOrderEditStore` | La interfaz recupera una orden existente y permite actualizar sus campos modificables.; Una actualización válida incrementa la versión y solo se confirma después de persistirse.; Las órdenes inexistentes, los estados no modificables y las versiones obsoletas producen errores explícitos sin sobrescrituras.; Los fallos de lectura o escritura de DynamoDB se muestran como errores recuperables y no como datos vacíos o éxitos. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Sincronización de formularios React con lecturas y conflictos remotos | `client/src/features/orders/components/OrderEditorPanel.tsx:OrderEditorPanel` | La interfaz recupera una orden existente y permite actualizar sus campos modificables.; Una actualización válida incrementa la versión y solo se confirma después de persistirse.; Las órdenes inexistentes, los estados no modificables y las versiones obsoletas producen errores explícitos sin sobrescrituras.; Los fallos de lectura o escritura de DynamoDB se muestran como errores recuperables y no como datos vacíos o éxitos. | — | — |
| f3 — Eliminación de órdenes y manejo de errores | Elegibilidad de borrado y consistencia ante concurrencia | `api/src/application/orders/delete-order.service.ts:DeleteOrderService` | Una orden pendiente puede eliminarse tras confirmación y deja de existir en DynamoDB.; Cancelar la confirmación no realiza llamadas de eliminación.; Las órdenes inexistentes o no eliminables conservan su estado y producen un error comprensible.; Una modificación concurrente o un fallo de DynamoDB nunca se reporta como eliminación exitosa. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Eliminación de órdenes y manejo de errores | Borrado condicional y traducción de resultados de DynamoDB | `api/src/infrastructure/dynamodb/dynamo-order-deleter.ts:DynamoOrderDeleter` | Una orden pendiente puede eliminarse tras confirmación y deja de existir en DynamoDB.; Cancelar la confirmación no realiza llamadas de eliminación.; Las órdenes inexistentes o no eliminables conservan su estado y producen un error comprensible.; Una modificación concurrente o un fallo de DynamoDB nunca se reporta como eliminación exitosa. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Eliminación de órdenes y manejo de errores | Acciones destructivas seguras en React | `client/src/features/orders/components/DeleteOrderButton.tsx:DeleteOrderButton` | Una orden pendiente puede eliminarse tras confirmación y deja de existir en DynamoDB.; Cancelar la confirmación no realiza llamadas de eliminación.; Las órdenes inexistentes o no eliminables conservan su estado y producen un error comprensible.; Una modificación concurrente o un fallo de DynamoDB nunca se reporta como eliminación exitosa. | — | — |
| f4 — Versionado de la infraestructura y decisiones de diseño | Decisiones de diseño de consistencia expresadas como reglas verificables | — | La configuración Terraform describe una tabla compatible con las claves y condiciones usadas por los adaptadores y supera la validación estática sin credenciales reales.; La decisión registrada compara las alternativas de consistencia, sus costos y riesgos, y coincide con el comportamiento observable de p10.; La política distingue lecturas posteriores a escritura de refrescos rutinarios y rechaza contextos o modos inválidos.; Los casos de aceptación de p10 se ejecutan sin acceso a AWS ni a Terraform. | — | — |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". Fallan hasta que resuelvas la práctica de cada fase. No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Restricciones del pedido

| Restriccion | Donde se cumple | Estado |
|-------------|-----------------|--------|
| Configurar el entorno de desarrollo y permitir la creación y persistencia de órdenes en DynamoDB. | `api/src/acceptance/f1.test.ts` > Persiste una orden nueva con escritura condicional | Sin verificar |
| Implementar la funcionalidad para leer y actualizar órdenes en DynamoDB. | sin ubicar | Restriccion no verificada en sin ubicar |
| Implementar la funcionalidad para eliminar órdenes y manejar errores en el proceso. | sin ubicar | Restriccion no verificada en sin ubicar |
| Versionar la infraestructura utilizando Terraform y tomar decisiones de diseño informadas. | chequeo estatico (code): exige `terraform`, `resource`, `aws_dynamodb_table` | Verificada |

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
2. `cd infra && terraform init -backend=false && terraform -chdir=modules/dynamodb-orders init -backend=false && terraform -chdir=modules/orders-api-iam init -backend=false && terraform validate && terraform -chdir=modules/dynamodb-orders validate && terraform -chdir=modules/orders-api-iam validate` — componente `infra` (support).
3. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
4. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders`
  - `GET /orders/{id}`
  - `PUT /orders/{id}`
  - `DELETE /orders/{id}`
- `client` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders`
  - `GET /orders/{id}`
  - `PUT /orders/{id}`
  - `DELETE /orders/{id}`

## Verificacion

Ejecuta este comando; si falla, revisa el mensaje antes de tocar codigo. Este comando solo comprueba instalación, compilación y validación de configuración; las pruebas de aceptacion fallan hasta que resuelvas la práctica de cada fase y se ejecutan por separado con el comando de cada fase:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/dynamodb-orders init -backend=false && terraform -chdir=modules/orders-api-iam init -backend=false && terraform validate && terraform -chdir=modules/dynamodb-orders validate && terraform -chdir=modules/orders-api-iam validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*