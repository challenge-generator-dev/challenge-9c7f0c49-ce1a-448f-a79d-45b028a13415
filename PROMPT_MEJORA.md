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

- `api/src/application/orders/create-order.service.ts` — La pieza p1 (Validación y construcción de agregados antes de persistir, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/dynamodb/dynamo-order-writer.ts` — La pieza p2 (Persistencia condicional y mapeo de errores de DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/orders/order-editor.service.ts` — La pieza p4 (Reglas de actualización y concurrencia optimista, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/dynamodb/dynamo-order-edit-store.ts` — La pieza p5 (Lectura y actualización condicional en DynamoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/orders/delete-order.service.ts` — La pieza p7 (Elegibilidad de borrado y consistencia ante concurrencia, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/dynamodb/dynamo-order-deleter.ts` — La pieza p8 (Borrado condicional y traducción de resultados de DynamoDB, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/orders/list-orders.service.ts` — absorbida: fuga de la pieza p1
- `client/src/features/orders/components/CreateOrderForm.tsx` — La pieza p3 (Formularios React resilientes y consumo de puertos de API, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/components/OrderEditorPanel.tsx` — La pieza p6 (Sincronización de formularios React con lecturas y conflictos remotos, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/components/DeleteOrderButton.tsx` — La pieza p9 (Acciones destructivas seguras en React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/app/OrdersPage.tsx` — absorbida: fuga de la pieza p3
- `client/src/features/orders/state/orders-state.tsx` — absorbida: fuga de la pieza p3
- `client/src/shared/ui/ErrorAlert.tsx` — absorbida: fuga de la pieza p9
- `client/src/features/orders/components/OrderFormFields.tsx` — absorbida: fuga de la pieza p9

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

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/dynamodb-orders init -backend=false && terraform -chdir=modules/orders-api-iam init -backend=false && terraform validate && terraform -chdir=modules/dynamodb-orders validate && terraform -chdir=modules/orders-api-iam validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB desde la interfaz (corrida e2e m7)

### Misión / candidato
Gestionar ordenes

### Reto
- Tema: Persistir ordenes en DynamoDB desde la interfaz
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de operaciones CRUD de ordenes en DynamoDB
- Tiempo estimado: 10 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y persistencia de órdenes — objetivo: Configurar el entorno de desarrollo y permitir la creación y persistencia de órdenes en DynamoDB. — entregable (NO resolver): Entorno de desarrollo configurado y funcionalidad para crear y persistir órdenes en DynamoDB.
- Fase 2: Lectura y actualización de órdenes — objetivo: Implementar la funcionalidad para leer y actualizar órdenes en DynamoDB. — entregable (NO resolver): Funcionalidad para leer y actualizar órdenes en DynamoDB.
- Fase 3: Eliminación de órdenes y manejo de errores — objetivo: Implementar la funcionalidad para eliminar órdenes y manejar errores en el proceso. — entregable (NO resolver): Funcionalidad para eliminar órdenes y manejo de errores en las operaciones CRUD.
- Fase 4: Versionado de la infraestructura y decisiones de diseño — objetivo: Versionar la infraestructura utilizando Terraform y tomar decisiones de diseño informadas. — entregable (NO resolver): Configuración Terraform validable para la persistencia, registro de la decisión de consistencia y una política ejecutable en el componente api que documenta y prueba esa decisión.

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
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "@nestjs/common": "10.4.22",
    "@nestjs/config": "4.0.4",
    "@nestjs/core": "10.4.22",
    "@nestjs/platform-express": "10.4.22",
    "@nestjs/testing": "10.4.22",
    "class-transformer": "0.5.1",
    "class-validator": "0.15.1",
    "express": "5.3.0",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2",
    "ts-node": "10.9.2"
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

// === ARCHIVO: api/src/config/orders-runtime.config.ts ===
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class OrdersRuntimeConfig {
  private readonly region: string;
  private readonly tableName: string;
  private readonly endpoint: string;

  constructor(private readonly configService: ConfigService) {
    this.region = this.configService.get<string>('DYNAMODB_REGION') || 'us-east-1';
    this.tableName = this.configService.get<string>('DYNAMODB_TABLE_NAME') || 'orders';
    this.endpoint = this.configService.get<string>('DYNAMODB_ENDPOINT') || 'http://localhost:8000';
  }

  getRegion(): string {
    return this.region;
  }

  getTableName(): string {
    return this.tableName;
  }

  getEndpoint(): string {
    return this.endpoint;
  }
}

// === ARCHIVO: api/src/orders/orders.module.ts ===
import { Module } from '@nestjs/common';
import { OrdersController } from '../infrastructure/http/orders/orders.controller';
import { OrdersService } from './orders.service';
import { OrdersRuntimeConfig } from '../config/orders-runtime.config';
import { DynamoDBModule } from '../dynamodb/dynamodb.module';
import { CreateOrderService } from '../application/orders/create-order.service';
import { ListOrdersService } from '../application/orders/list-orders.service';
import { OrderEditor } from '../application/orders/order-editor.service';
import { DeleteOrderService } from '../application/orders/delete-order.service';
import { OrderHttpMapper } from '../infrastructure/http/orders/order-http.mapper';
import { OrderReadConsistencyPolicy } from '../application/orders/order-read-consistency.policy';

@Module({
  imports: [DynamoDBModule],
  controllers: [OrdersController],
  providers: [
    OrdersService,
    OrdersRuntimeConfig,
    CreateOrderService,
    ListOrdersService,
    OrderEditor,
    DeleteOrderService,
    OrderHttpMapper,
    OrderReadConsistencyPolicy,
    {
      provide: 'OrderWriter',
      useClass: require('../infrastructure/dynamodb/dynamo-order-writer').DynamoOrderWriter,
    },
    {
      provide: 'OrderReader',
      useClass: require('../infrastructure/dynamodb/dynamo-order-reader').DynamoOrderReader,
    },
    {
      provide: 'OrderEditStore',
      useClass: require('../infrastructure/dynamodb/dynamo-order-edit-store').DynamoOrderEditStore,
    },
    {
      provide: 'OrderDeletionStore',
      useClass: require('../infrastructure/dynamodb/dynamo-order-deleter').DynamoOrderDeleter,
    },
    {
      provide: 'OrderIdGenerator',
      useClass: require('../infrastructure/dynamodb/system-order-id-generator').SystemOrderIdGenerator,
    },
  ],
})
export class OrdersModule {}

// === ARCHIVO: api/src/dynamodb/dynamodb.module.ts ===
import { Module } from '@nestjs/common';
import { DynamoDBDocumentClientProvider } from '../infrastructure/dynamodb/dynamodb-document-client.provider';
import { DynamoOrderWriter } from '../infrastructure/dynamodb/dynamo-order-writer';
import { DynamoOrderReader } from '../infrastructure/dynamodb/dynamo-order-reader';
import { DynamoOrderDeleter } from '../infrastructure/dynamodb/dynamo-order-deleter';
import { DynamoOrderEditStore } from '../infrastructure/dynamodb/dynamo-order-edit-store';
import { SystemOrderIdGenerator } from '../infrastructure/dynamodb/system-order-id-generator';

@Module({
  providers: [
    DynamoDBDocumentClientProvider,
    DynamoOrderWriter,
    DynamoOrderReader,
    DynamoOrderDeleter,
    DynamoOrderEditStore,
    SystemOrderIdGenerator,
  ],
  exports: [
    DynamoDBDocumentClientProvider,
    DynamoOrderWriter,
    DynamoOrderReader,
    DynamoOrderDeleter,
    DynamoOrderEditStore,
    SystemOrderIdGenerator,
  ],
})
export class DynamoDBModule {}

// === ARCHIVO: api/src/domain/orders/order.model.ts ===
import { OrderItemInput, OrderItem, CreateOrderRequest, Order, UpdateOrderRequest, DeleteOrderResult } from './order.model';

export class OrderItemInput {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export class OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;

  constructor(data: OrderItemInput) {
    this.productId = data.productId;
    this.quantity = data.quantity;
    this.unitPrice = data.unitPrice;
    this.lineTotal = this.calculateLineTotal();
  }

  private calculateLineTotal(): number {
    return this.quantity * this.unitPrice;
  }
}

export class CreateOrderCommand {
  customerId: string;
  description: string;
  items: OrderItemInput[];

  constructor(data: { customerId: string; description: string; items: OrderItemInput[] }) {
    this.customerId = data.customerId;
    this.description = data.description;
    this.items = data.items;
  }
}

export class UpdateOrderInput {
  description: string;
  status: string;
  items: OrderItemInput[];
  version: number;

  constructor(data: { description: string; status: string; items: OrderItemInput[]; version: number }) {
    this.description = data.description;
    this.status = data.status;
    this.items = data.items;
    this.version = data.version;
  }
}

export enum OrderStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export class CreateOrderRequest {
  customerId: string;
  description: string;
  items: OrderItemInput[];

  constructor(data: { customerId: string; description: string; items: OrderItemInput[] }) {
    this.customerId = data.customerId;
    this.description = data.description;
    this.items = data.items;
  }
}

export class Order {
  id: string;
  customerId: string;
  description: string;
  status: string;
  items: OrderItem[];
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;

  constructor(data: {
    id: string;
    customerId: string;
    description: string;
    status: string;
    items: OrderItemInput[];
    total: number;
    version: number;
    createdAt: string;
    updatedAt: string;
  }) {
    this.id = data.id;
    this.customerId = data.customerId;
    this.description = data.description;
    this.status = data.status;
    this.items = data.items.map((item) => new OrderItem(item));
    this.total = this.calculateTotal();
    this.version = data.version;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  private calculateTotal(): number {
    return this.items.reduce((total, item) => total + item.lineTotal, 0);
  }
}

export class UpdateOrderRequest {
  description: string;
  status: string;
  items: OrderItemInput[];
  version: number;

  constructor(data: { description: string; status: string; items: OrderItemInput[]; version: number }) {
    this.description = data.description;
    this.status = data.status;
    this.items = data.items;
    this.version = data.version;
  }
}

export class DeleteOrderResult {
  id: string;
  deleted: boolean;

  constructor(data: { id: string; deleted: boolean }) {
    this.id = data.id;
    this.deleted = data.deleted;
  }
}

// === ARCHIVO: api/src/domain/orders/order-read-consistency.model.ts ===
export class OrderReadConsistencyContext {
  consistencyLevel: 'strong' | 'eventual';
  reason: string;

  constructor(consistencyLevel: 'strong' | 'eventual', reason: string) {
    this.consistencyLevel = consistencyLevel;
    this.reason = reason;
  }
}

export class ReadConsistencyContext {
  consistencyLevel: 'strong' | 'eventual';
  reason: string;

  constructor(consistencyLevel: 'strong' | 'eventual', reason: string) {
    this.consistencyLevel = consistencyLevel;
    this.reason = reason;
  }
}

export class OrderReadConsistencyResult {
  order: Order;
  consistencyLevel: 'strong' | 'eventual';

  constructor(order: Order, consistencyLevel: 'strong' | 'eventual') {
    this.order = order;
    this.consistencyLevel = consistencyLevel;
  }
}

export class ReadConsistencyDecision {
  consistencyLevel: 'strong' | 'eventual';
  reason: string;

  constructor(consistencyLevel: 'strong' | 'eventual', reason: string) {
    this.consistencyLevel = consistencyLevel;
    this.reason = reason;
  }
}

// === ARCHIVO: api/src/domain/orders/order-errors.ts ===
export class OrderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderError';
  }
}

export class OrderNotFoundError extends OrderError {
  constructor(id: string) {
    super(`Order with ID ${id} not found`);
    this.name = 'OrderNotFoundError';
  }
}

export class OrderConflictError extends OrderError {
  constructor(id: string) {
    super(`Order with ID ${id} already exists`);
    this.name = 'OrderConflictError';
  }
}

export class OrderVersionMismatchError extends OrderError {
  constructor(id: string, expectedVersion: number, actualVersion: number) {
    super(
      `Order with ID ${id} has a version mismatch. Expected version: ${expectedVersion}, actual version: ${actualVersion}`
    );
    this.name = 'OrderVersionMismatchError';
  }
}

export class OrderDeletionError extends OrderError {
  constructor(id: string, reason: string) {
    super(`Failed to delete order with ID ${id}. Reason: ${reason}`);
    this.name = 'OrderDeletionError';
  }
}

// === ARCHIVO: api/src/application/orders/create-order.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Inject } from '@nestjs/common';
import { Order, CreateOrderRequest, OrderItem } from '../../domain/orders/order.model';
import { OrderWriter } from '../../domain/orders/ports/order-writer.port';
import { OrderIdGenerator } from '../../domain/orders/ports/order-id-generator.port';
import { OrderError as OrderValidationError, OrderError as OrderStorageError } from '../../domain/orders/order-errors';

@Injectable()
export class CreateOrderService {
  constructor(
    @Inject('OrderWriter') private readonly orderWriter: OrderWriter,
    @Inject('OrderIdGenerator') private readonly orderIdGenerator: OrderIdGenerator,
  ) {}

  async execute(command: CreateOrderRequest): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private validateCommand(command: CreateOrderRequest): void {
    throw new Error('TODO(reto): validateCommand');
  }
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamo-order-writer.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';
import { Order } from '../../domain/orders/order.model';
import { OrderWriter } from '../../domain/orders/ports/order-writer.port';
import { OrderTableConfig } from '../../domain/orders/ports/order-table-config.port';
import { OrderError as OrderStorageError, OrderConflictError } from '../../domain/orders/order-errors';

@Injectable()
export class DynamoOrderWriter implements OrderWriter {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableConfig: OrderTableConfig,
  ) {}

  async save(order: Order): Promise<void> {
    throw new Error('TODO(reto): save');
  }
}

// === ARCHIVO: api/src/application/orders/order-editor.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Inject } from '@nestjs/common';
import { Order } from '../../domain/orders/order.model';
import { UpdateOrderInput } from '../../domain/orders/order.model';
import { OrderEditStore } from '../../domain/orders/ports/order-edit-store.port';
import { OrderNotFoundError, OrderConflictError, OrderError as OrderValidationError } from '../../domain/orders/order-errors';

@Injectable()
export class OrderEditor {
  constructor(@Inject('OrderEditStore') private readonly orderEditStore: OrderEditStore) {}

  async get(orderId: string): Promise<Order> {
    throw new Error('TODO(reto): get');
  }

  async update(orderId: string, changes: UpdateOrderInput, expectedVersion: number): Promise<Order> {
    throw new Error('TODO(reto): update');
  }
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamo-order-edit-store.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { DynamoDBDocumentClient, GetCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { Order } from '../../domain/orders/order.model';
import { OrderEditStore } from '../../domain/orders/ports/order-edit-store.port';
import { OrderTableConfig } from '../../domain/orders/ports/order-table-config.port';
import { OrderNotFoundError, OrderConflictError, OrderError as OrderStorageError } from '../../domain/orders/order-errors';

@Injectable()
export class DynamoOrderEditStore implements OrderEditStore {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableConfig: OrderTableConfig,
  ) {}

  async getById(orderId: string): Promise<Order | null> {
    throw new Error('TODO(reto): getById');
  }

  async update(order: Order, expectedVersion: number): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  private mapItemToOrder(item: any): Order {
    throw new Error('TODO(reto): mapItemToOrder');
  }
}

// === ARCHIVO: api/src/application/orders/delete-order.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Inject } from '@nestjs/common';
import { OrderDeletionStore } from '../../domain/orders/ports/order-deletion-store.port';
import { OrderStatus } from '../../domain/orders/order.model';
import { OrderError as OrderValidationError, OrderNotFoundError, OrderError as OrderNotDeletableError, OrderConflictError, OrderError as OrderStorageError } from '../../domain/orders/order-errors';

@Injectable()
export class DeleteOrderService {
  constructor(@Inject('OrderDeletionStore') private readonly deletionStore: OrderDeletionStore) {}

  async execute(orderId: string): Promise<void> {
    throw new Error('TODO(reto): execute');
  }
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamo-order-deleter.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { DynamoDBDocumentClient, GetCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { OrderDeletionStore } from '../../domain/orders/ports/order-deletion-store.port';
import { OrderStatus } from '../../domain/orders/order.model';
import { OrderTableConfig } from '../../domain/orders/ports/order-table-config.port';
import { OrderError as OrderStorageError } from '../../domain/orders/order-errors';

@Injectable()
export class DynamoOrderDeleter implements OrderDeletionStore {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableConfig: OrderTableConfig,
  ) {}

  async findStatus(orderId: string): Promise<OrderStatus | null> {
    throw new Error('TODO(reto): findStatus');
  }

  async deleteIfStatus(orderId: string, status: OrderStatus): Promise<boolean> {
    throw new Error('TODO(reto): deleteIfStatus');
  }
}

// === ARCHIVO: api/src/acceptance/f1.test.ts ===
import { Test } from '@nestjs/testing';
import { CreateOrderService } from '../application/orders/create-order.service';
import { DynamoOrderWriter } from '../infrastructure/dynamodb/dynamo-order-writer';
import { Order, CreateOrderCommand } from '../domain/orders/order.model';
import { OrderWriter } from '../domain/orders/ports/order-writer.port';
import { OrderIdGenerator } from '../domain/orders/ports/order-id-generator.port';
import { OrderError as OrderValidationError, OrderError as OrderStorageError, OrderConflictError } from '../domain/orders/order-errors';

class MockOrderWriter implements OrderWriter {
  saveMock: jest.Mock;

  constructor() {
    this.saveMock = jest.fn();
  }

  async save(order: Order): Promise<void> {
    return this.saveMock(order);
  }
}

class MockOrderIdGenerator implements OrderIdGenerator {
  generateMock: jest.Mock;

  constructor() {
    this.generateMock = jest.fn().mockReturnValue('fixed-id');
  }

  generate(): string {
    return this.generateMock();
  }
}

describe('CreateOrderService', () => {
  let service: CreateOrderService;
  let mockWriter: MockOrderWriter;
  let mockIdGenerator: MockOrderIdGenerator;

  beforeEach(async () => {
    mockWriter = new MockOrderWriter();
    mockIdGenerator = new MockOrderIdGenerator();

    const module = await Test.createTestingModule({
      providers: [
        CreateOrderService,
        { provide: 'OrderWriter', useValue: mockWriter },
        { provide: 'OrderIdGenerator', useValue: mockIdGenerator },
      ],
    }).compile();

    service = module.get<CreateOrderService>(CreateOrderService);
  });

  it('Crea una orden pendiente con identidad y total calculados', async () => {
    const command: CreateOrderCommand = {
      customerId: 'customer-1',
      description: 'Test order',
      items: [
        { productId: 'product-1', quantity: 2, unitPrice: 10 },
        { productId: 'product-2', quantity: 1, unitPrice: 20 },
      ],
    };

    const result = await service.execute(command);

    expect(mockIdGenerator.generateMock).toHaveBeenCalled();
    expect(mockWriter.saveMock).toHaveBeenCalledWith(expect.objectContaining({
      id: 'fixed-id',
      customerId: 'customer-1',
      status: 'pending',
      total: 40,
      version: 1,
    }));
    expect(result.total).toBe(40);
  });

  it('Rechaza una orden sin ítems', async () => {
    const command: CreateOrderCommand = {
      customerId: 'customer-1',
      description: 'Empty order',
      items: [],
    };

    await expect(service.execute(command)).rejects.toThrow(OrderValidationError);
    expect(mockWriter.saveMock).not.toHaveBeenCalled();
  });

  it('Rechaza cantidades o precios inválidos', async () => {
    const command: CreateOrderCommand = {
      customerId: 'customer-1',
      description: 'Invalid order',
      items: [
        { productId: 'product-1', quantity: 0, unitPrice: 10 },
      ],
    };

    await expect(service.execute(command)).rejects.toThrow(OrderValidationError);
    expect(mockWriter.saveMock).not.toHaveBeenCalled();
  });

  it('No oculta un fallo de persistencia', async () => {
    mockWriter.saveMock.mockRejectedValue(new Error('Storage failure'));

    const command: CreateOrderCommand = {
      customerId: 'customer-1',
      description: 'Failing order',
      items: [
        { productId: 'product-1', quantity: 1, unitPrice: 10 },
      ],
    };

    await expect(service.execute(command)).rejects.toThrow(OrderStorageError);
  });
});

describe('DynamoOrderWriter', () => {
  let writer: DynamoOrderWriter;
  let mockClient: any;
  let mockTableConfig: any;

  beforeEach(() => {
    mockClient = {
      send: jest.fn(),
    };
    mockTableConfig = {
      getTableName: jest.fn().mockReturnValue('OrdersTable'),
    };

    writer = new DynamoOrderWriter(mockClient, mockTableConfig);
  });

  it('Persiste una orden nueva con escritura condicional', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [{ productId: 'product-1', quantity: 1, unitPrice: 10 }],
      total: 10,
      version: 1,
      createdAt: '2023-01-01T00:00:00Z',
      updatedAt: '2023-01-01T00:00:00Z',
    });
    order.total = 10;

    await writer.save(order);

    expect(mockClient.send).toHaveBeenCalledWith(expect.objectContaining({
      input: {
        TableName: 'OrdersTable',
        Item: expect.objectContaining({
          id: 'order-1',
          status: 'pending',
          version: 1,
        }),
        ConditionExpression: 'attribute_not_exists(id)',
      },
    }));
  });

  it('Traduce una colisión de identidad', async () => {
    mockClient.send.mockRejectedValue({ name: 'ConditionalCheckFailedException' });

    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [{ productId: 'product-1', quantity: 1, unitPrice: 10 }],
      total: 10,
      version: 1,
      createdAt: '2023-01-01T00:00:00Z',
      updatedAt: '2023-01-01T00:00:00Z',
    });
    order.total = 10;

    await expect(writer.save(order)).rejects.toThrow(OrderConflictError);
  });

  it('Traduce una indisponibilidad de DynamoDB', async () => {
    mockClient.send.mockRejectedValue(new Error('Timeout'));

    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [{ productId: 'product-1', quantity: 1, unitPrice: 10 }],
      total: 10,
      version: 1,
      createdAt: '2023-01-01T00:00:00Z',
      updatedAt: '2023-01-01T00:00:00Z',
    });
    order.total = 10;

    await expect(writer.save(order)).rejects.toThrow(OrderStorageError);
  });
});

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
import { Test } from '@nestjs/testing';
import { OrderEditor } from '../application/orders/order-editor.service';
import { OrderEditStore } from '../domain/orders/ports/order-edit-store.port';
import { Order, UpdateOrderRequest } from '../domain/orders/order.model';
import { OrderNotFoundError, OrderConflictError, OrderVersionMismatchError } from '../domain/orders/order-errors';

class MockOrderEditStore implements OrderEditStore {
  private orders: Record<string, Order> = {};
  private shouldFail: boolean = false;
  private failWith: Error | null = null;

  setOrder(order: Order): void {
    this.orders[order.id] = order;
  }

  setFail(failWith: Error): void {
    this.shouldFail = true;
    this.failWith = failWith;
  }

  async getById(orderId: string): Promise<Order | null> {
    if (this.shouldFail) throw this.failWith;
    return this.orders[orderId] || null;
  }

  async update(order: Order, expectedVersion: number): Promise<void> {
    if (this.shouldFail) throw this.failWith;
    const existing = this.orders[order.id];
    if (!existing) throw new Error('Order not found');
    if (existing.version !== expectedVersion) {
      throw new Error('ConditionalCheckFailedException');
    }
    this.orders[order.id] = order;
  }
}

describe('OrderEditor (fase f2)', () => {
  let editor: OrderEditor;
  let mockStore: MockOrderEditStore;

  beforeEach(async () => {
    mockStore = new MockOrderEditStore();

    const module = await Test.createTestingModule({
      providers: [
        OrderEditor,
        { provide: 'OrderEditStore', useValue: mockStore },
      ],
    }).compile();

    editor = module.get<OrderEditor>(OrderEditor);
  });

  it('Obtiene una orden existente', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [],
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    mockStore.setOrder(order);

    const result = await editor.get('order-1');
    expect(result).toEqual(order);
  });

  it('Informa una orden inexistente', async () => {
    await expect(editor.get('non-existent')).rejects.toThrow(OrderNotFoundError);
  });

  it('Actualiza campos permitidos con la versión esperada', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [],
      version: 3,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    mockStore.setOrder(order);

    const changes = new UpdateOrderRequest({
      description: 'Updated description',
      status: 'pending',
      items: [],
      version: 3,
    });

    const result = await editor.update('order-1', changes, 3);
    expect(result.description).toBe('Updated description');
    expect(result.version).toBe(4);
  });

  it('Rechaza cambios de una orden enviada', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'shipped',
      items: [],
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    mockStore.setOrder(order);

    const changes = new UpdateOrderRequest({
      description: 'Updated description',
      status: 'shipped',
      items: [],
      version: 1,
    });

    await expect(editor.update('order-1', changes, 1)).rejects.toThrow('Order in shipped state cannot be modified');
  });

  it('Rechaza una versión obsoleta', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [],
      version: 4,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    mockStore.setOrder(order);

    const changes = new UpdateOrderRequest({
      description: 'Updated description',
      status: 'pending',
      items: [],
      version: 3,
    });

    await expect(editor.update('order-1', changes, 3)).rejects.toThrow(OrderConflictError);
  });

  it('Rechaza una actualización vacía', async () => {
    const order = new Order({
      id: 'order-1',
      customerId: 'customer-1',
      description: 'Test order',
      status: 'pending',
      items: [],
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    mockStore.setOrder(order);

    const changes = new UpdateOrderRequest({
      description: '',
      status: 'pending',
      items: [],
      version: 1,
    });

    await expect(editor.update('order-1', changes, 1)).rejects.toThrow('Update request contains no valid changes');
  });
});

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import { Test } from '@nestjs/testing';
import { DeleteOrderService } from '../application/orders/delete-order.service';
import { OrderDeletionStore } from '../domain/orders/ports/order-deletion-store.port';
import { OrderStatus } from '../domain/orders/order.model';
import { OrderError as OrderValidationError, OrderNotFoundError, OrderError as OrderNotDeletableError, OrderConflictError, OrderError as OrderStorageError } from '../domain/orders/order-errors';

class MockOrderDeletionStore implements OrderDeletionStore {
  private statusMap: Record<string, OrderStatus> = {};
  private shouldFail: boolean = false;
  private failWith: Error | null = null;

  setStatus(orderId: string, status: OrderStatus): void {
    this.statusMap[orderId] = status;
  }

  setFail(failWith: Error): void {
    this.shouldFail = true;
    this.failWith = failWith;
  }

  async findStatus(orderId: string): Promise<OrderStatus | null> {
    if (this.shouldFail) throw this.failWith;
    return this.statusMap[orderId] || null;
  }

  async deleteIfStatus(orderId: string, status: OrderStatus): Promise<boolean> {
    if (this.shouldFail) throw this.failWith;
    const currentStatus = this.statusMap[orderId];
    if (currentStatus === undefined) return false;
    if (currentStatus !== status) return false;
    delete this.statusMap[orderId];
    return true;
  }
}

describe('DeleteOrderService (fase f3)', () => {
  let service: DeleteOrderService;
  let mockStore: MockOrderDeletionStore;

  beforeEach(async () => {
    mockStore = new MockOrderDeletionStore();

    const module = await Test.createTestingModule({
      providers: [
        DeleteOrderService,
        { provide: 'OrderDeletionStore', useValue: mockStore },
      ],
    }).compile();

    service = module.get<DeleteOrderService>(DeleteOrderService);
  });

  it('Elimina una orden pendiente', async () => {
    mockStore.setStatus('order-1', OrderStatus.PENDING);
    await expect(service.execute('order-1')).resolves.not.toThrow();
  });

  it('Rechaza una identidad vacía', async () => {
    await expect(service.execute('')).rejects.toThrow(OrderValidationError);
  });

  it('Informa que la orden no existe', async () => {
    await expect(service.execute('non-existent')).rejects.toThrow(OrderNotFoundError);
  });

  it('Impide eliminar una orden completada', async () => {
    mockStore.setStatus('order-1', OrderStatus.COMPLETED);
    await expect(service.execute('order-1')).rejects.toThrow(OrderNotDeletableError);
  });

  it('Detecta un cambio concurrente antes del borrado', async () => {
    mockStore.setStatus('order-1', OrderStatus.PENDING);
    jest.spyOn(mockStore, 'deleteIfStatus').mockResolvedValueOnce(false);
    await expect(service.execute('order-1')).rejects.toThrow(OrderConflictError);
  });

  it('Propaga una indisponibilidad del almacén', async () => {
    mockStore.setFail(new Error('DynamoDB timeout'));
    await expect(service.execute('order-1')).rejects.toThrow(OrderStorageError);
  });
});

// === ARCHIVO: api/src/domain/orders/ports/order-writer.port.ts ===
/**
 * Puerto de escritura de órdenes definido por el dominio.
 * El dominio delega en este puerto para persistir nuevas órdenes,
 * sin conocer la tecnología subyacente (DynamoDB, SQL, etc.).
 */
export interface OrderWriter {
    /**
     * Persiste una orden nueva.
     * @param order La orden a persistir. Debe tener identidad generada y estado inicial válido.
     * @throws OrderConflictError si la identidad ya existe.
     * @throws OrderStorageError si ocurre un error de almacenamiento no recuperable.
     */
    save(order: Order): Promise<void>;
}

// === ARCHIVO: api/src/domain/orders/ports/order-id-generator.port.ts ===
/**
 * Puerto para generar identidades únicas de órdenes.
 * Permite desacoplar el dominio de la tecnología de generación (UUID, ULID, AWS SDK, etc.).
 */
export interface OrderIdGenerator {
    /**
     * Genera un identificador único para una nueva orden.
     * @returns Un string que representa el ID único.
     */
    generate(): string;
}

// === ARCHIVO: api/src/domain/orders/ports/order-edit-store.port.ts ===
import { Order } from '../order.model';

/**
 * Puerto de lectura y actualización condicional de órdenes.
 * Usado por las reglas de edición para recuperar y modificar órdenes
 * sin acoplarse a DynamoDB.
 */
export interface OrderEditStore {
    /**
     * Recupera una orden por su ID.
     * @param orderId Identificador de la orden.
     * @returns La orden si existe, o null si no existe.
     * @throws OrderStorageError si ocurre un error de almacenamiento no recuperable.
     */
    getById(orderId: string): Promise<Order | null>;

    /**
     * Actualiza una orden con condición de versión.
     * @param order Orden con los cambios aplicados.
     * @param expectedVersion Versión esperada para detectar cambios concurrentes.
     * @throws OrderNotFoundError si la orden no existe.
     * @throws OrderVersionMismatchError si la versión no coincide (cambio concurrente).
     * @throws OrderStorageError si ocurre un error de almacenamiento no recuperable.
     */
    update(order: Order, expectedVersion: number): Promise<void>;
}

// === ARCHIVO: api/src/domain/orders/ports/order-deletion-store.port.ts ===
/**
 * Puerto para consultar estado y ejecutar borrado condicionado de órdenes.
 * Define la interfaz que el dominio espera para operaciones de eliminación,
 * permitiendo que la implementación concreta (DynamoDB, in-memory, etc.)
 * sea reemplazable sin afectar la lógica de negocio.
 */
export interface OrderDeletionStore {
    /**
     * Consulta el estado actual de una orden para determinar si puede ser eliminada.
     * @param orderId Identificador único de la orden.
     * @returns El estado de la orden si existe, o `null` si no existe.
     * @throws OrderError si ocurre un error de infraestructura (ej. DynamoDB no disponible).
     */
    findStatus(orderId: string): Promise<OrderStatus | null>;

    /**
     * Elimina una orden si su estado coincide con el esperado.
     * @param orderId Identificador único de la orden.
     * @param status Estado requerido para permitir la eliminación.
     * @returns `true` si la orden fue eliminada, `false` si no cumplía la condición.
     * @throws OrderError si ocurre un error de infraestructura.
     */
    deleteIfStatus(orderId: string, status: OrderStatus): Promise<boolean>;
}

// === ARCHIVO: api/src/domain/orders/ports/order-reader.port.ts ===
import { OrderReadConsistencyContext } from '../order-read-consistency.model';
import { Order } from '../order.model';

/**
 * Puerto de consulta de órdenes con contexto de consistencia y límite de listado.
 * Define la interfaz que el dominio espera para operaciones de lectura,
 * permitiendo implementaciones concretas (DynamoDB, in-memory, etc.)
 * que respeten las políticas de consistencia y paginación.
 */
export interface OrderReader {
    /**
     * Lista órdenes con consistencia configurable y límite de resultados.
     * @param context Contexto de consistencia (strong/eventual) y motivo.
     * @param limit Número máximo de órdenes a retornar (mínimo 1, máximo 100).
     * @param lastEvaluatedKey Clave de paginación para resultados parciales.
     * @returns Lista de órdenes y clave de paginación para el siguiente lote.
     * @throws OrderError si ocurre un error de infraestructura.
     */
    listOrders(
        context: OrderReadConsistencyContext | undefined,
        limit: number,
        lastEvaluatedKey?: Record<string, any>
    ): Promise<{ orders: Order[]; lastEvaluatedKey?: Record<string, any> }>;

    /**
     * Obtiene una orden por su identificador con consistencia configurable.
     * @param orderId Identificador único de la orden.
     * @param context Contexto de consistencia (strong/eventual) y motivo.
     * @returns La orden si existe, o `null` si no existe.
     * @throws OrderError si ocurre un error de infraestructura.
     */
    getOrder(
        orderId: string,
        context: OrderReadConsistencyContext | undefined
    ): Promise<Order | null>;
}

// === ARCHIVO: api/src/domain/orders/ports/order-table-config.port.ts ===
/**
 * Contrato de configuración de tabla e índice requerido por los adaptadores DynamoDB.
 * Define los parámetros mínimos que cualquier implementación debe proveer
 * para interactuar con la tabla de órdenes en DynamoDB.
 */
export interface OrderTableConfig {
    /**
     * Nombre de la tabla DynamoDB donde se almacenan las órdenes.
     */
    getTableName(): string;

    /**
     * Nombre del índice secundario global (GSI) utilizado para listar órdenes
     * ordenadas por fecha de creación.
     */
    getCreatedAtIndexName(): string;
}

// === ARCHIVO: api/src/application/orders/order-read-consistency.policy.ts ===
import { Injectable } from '@nestjs/common';
import { ReadConsistencyContext, ReadConsistencyDecision } from '../../domain/orders/order-read-consistency.model';
import { OrdersRuntimeConfig } from '../../config/orders-runtime.config';

@Injectable()
export class OrderReadConsistencyPolicy {
  private readonly STRONG_CONSISTENCY_REASONS = [
    'user-requested',
    'system-critical',
    'post-write-read'
  ];

  constructor(private readonly config: OrdersRuntimeConfig) {}

  decide(context: ReadConsistencyContext): ReadConsistencyDecision {
    if (this.STRONG_CONSISTENCY_REASONS.includes(context.reason)) {
      return new ReadConsistencyDecision('strong', 'Consistencia fuerte requerida por: ' + context.reason);
    }

    const isLocalEnvironment = this.config.getEndpoint().includes('localhost');
    if (isLocalEnvironment) {
      return new ReadConsistencyDecision('strong', 'Entorno local - forzando consistencia fuerte');
    }

    return new ReadConsistencyDecision('eventual', 'Consistencia eventual suficiente para: ' + context.reason);
  }

  shouldUseStrongConsistency(reason: string): boolean {
    return this.STRONG_CONSISTENCY_REASONS.includes(reason) ||
           this.config.getEndpoint().includes('localhost');
  }
}

// === ARCHIVO: api/src/application/orders/list-orders.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Inject } from '@nestjs/common';
import { Order } from '../../domain/orders/order.model';
import { OrderReader } from '../../domain/orders/ports/order-reader.port';
import { OrderReadConsistencyPolicy } from './order-read-consistency.policy';
import { ReadConsistencyContext } from '../../domain/orders/order-read-consistency.model';
import { OrderEditStore } from '../../domain/orders/ports/order-edit-store.port';

@Injectable()
export class ListOrdersService {
  private readonly DEFAULT_LIMIT = 20;

  constructor(
    @Inject('OrderReader') private readonly orderReader: OrderReader,
    @Inject('OrderEditStore') private readonly orderEditStore: OrderEditStore,
    private readonly consistencyPolicy: OrderReadConsistencyPolicy
  ) {}

  async execute(limit?: number, reason?: string): Promise<Order[]> {
    throw new Error('TODO(reto): execute');
  }

  async executeWithConsistencyControl(limit: number, reason: string): Promise<Order[]> {
    if (!reason) {
      throw new Error('Reason for consistency level must be provided');
    }

    const context = new ReadConsistencyContext(
      this.consistencyPolicy.shouldUseStrongConsistency(reason) ? 'strong' : 'eventual',
      reason
    );

    return this.orderReader.listOrders(context, limit);
  }
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamodb-document-client.provider.ts ===
import { Injectable, Logger } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, TranslateConfig } from '@aws-sdk/lib-dynamodb';
import { OrdersRuntimeConfig } from '../../config/orders-runtime.config';

@Injectable()
export class DynamoDBDocumentClientProvider {
  private readonly logger = new Logger(DynamoDBDocumentClientProvider.name);
  private client: DynamoDBDocumentClient;

  constructor(private readonly config: OrdersRuntimeConfig) {}

  getClient(): DynamoDBDocumentClient {
    if (!this.client) {
      this.initializeClient();
    }
    return this.client;
  }

  private initializeClient(): void {
    try {
      const dynamoDBClient = new DynamoDBClient({
        region: this.config.getRegion(),
        endpoint: this.config.getEndpoint() || undefined,
      });

      const translateConfig: TranslateConfig = { marshallOptions: { removeUndefinedValues: true } };
      this.client = DynamoDBDocumentClient.from(dynamoDBClient, translateConfig);

      this.logger.log('DynamoDBDocumentClient initialized successfully');
    } catch (error) {
      this.logger.error('Failed to initialize DynamoDBDocumentClient', error);
      throw new Error('Could not initialize DynamoDB client');
    }
  }
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamo-order-reader.ts ===
import { Injectable } from '@nestjs/common';
import { DynamoDBDocumentClient, QueryCommand } from '@aws-sdk/lib-dynamodb';
import { Order } from '../../domain/orders/order.model';
import { OrderReader } from '../../domain/orders/ports/order-reader.port';
import { OrderError as OrderStorageError } from '../../domain/orders/order-errors';
import { ReadConsistencyContext } from '../../domain/orders/order-read-consistency.model';
import { OrderTableConfig } from '../../domain/orders/ports/order-table-config.port';
import { OrderReadConsistencyResult } from '../../domain/orders/order-read-consistency.model';
import { OrderEditStore } from '../../domain/orders/ports/order-edit-store.port';
import { Inject } from '@nestjs/common';

@Injectable()
export class DynamoOrderReader implements OrderReader {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    @Inject('OrderTableConfig') private readonly tableConfig: OrderTableConfig,
    @Inject('OrderEditStore') private readonly orderEditStore: OrderEditStore,
  ) {}

  async listOrders(
    context: ReadConsistencyContext | undefined,
    limit: number,
    lastEvaluatedKey?: Record<string, any>
  ): Promise<Order[]> {
    const params = {
      TableName: this.tableConfig.getTableName(),
      IndexName: 'entityType-createdAt-index',
      KeyConditionExpression: '#entityType = :entityType',
      ExpressionAttributeNames: { '#entityType': 'entityType' },
      ExpressionAttributeValues: { ':entityType': 'Order' },
      Limit: limit || 10,
      ExclusiveStartKey: lastEvaluatedKey,
    };

    try {
      const result = await this.client.send(new QueryCommand(params));
      return result.Items?.map(item => this.mapItemToOrder(item, context?.consistencyLevel === 'strong').order) || [];
    } catch (error) {
      throw new OrderStorageError(`Failed to list orders: ${error.message}`);
    }
  }

  async getOrder(orderId: string, context: ReadConsistencyContext | undefined): Promise<Order | null> {
    return this.orderEditStore.getById(orderId);
  }

  private mapItemToOrder(item: any, consistentRead: boolean): OrderReadConsistencyResult {
    const order = new Order({
      id: item.id,
      customerId: item.customerId,
      description: item.description,
      status: item.status,
      items: item.items.map((i: any) => ({
        productId: i.productId,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        lineTotal: i.lineTotal,
      })),
      total: item.total,
      version: item.version,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
    return new OrderReadConsistencyResult(order, consistentRead ? 'strong' : 'eventual');
  }
}

// === ARCHIVO: api/src/infrastructure/dynamodb/system-order-id-generator.ts ===
import { Injectable } from '@nestjs/common';
import { OrderIdGenerator } from '../../domain/orders/ports/order-id-generator.port';
import { randomUUID } from 'crypto';

@Injectable()
export class SystemOrderIdGenerator implements OrderIdGenerator {
  private readonly prefix: string;

  constructor() {
    this.prefix = 'ord_';
  }

  generate(): string {
    return this.prefix + randomUUID();
  }

  validateId(id: string): boolean {
    return id.startsWith(this.prefix) && id.length === this.prefix.length + 36;
  }
}

// === ARCHIVO: api/src/infrastructure/http/orders/orders.dto.ts ===
import { IsString, IsNotEmpty, IsNumber, IsArray, ValidateNested, IsEnum, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { OrderItemInput, OrderItem, Order } from '../../../domain/orders/order.model';

export class OrderItemInputDto {
  @IsString()
  @IsNotEmpty()
  productId: string;

  @IsNumber()
  @IsNotEmpty()
  quantity: number;

  @IsNumber()
  @IsNotEmpty()
  unitPrice: number;
}

export class CreateOrderRequestDto {
  @IsString()
  @IsNotEmpty()
  customerId: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  items: OrderItemInputDto[];
}

export class OrderItemResponse {
  productId: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;

  constructor(item: OrderItem) {
    this.productId = item.productId;
    this.quantity = item.quantity;
    this.unitPrice = item.unitPrice;
    this.lineTotal = item.lineTotal;
  }
}

export class OrderResponse {
  id: string;
  customerId: string;
  description: string;
  status: string;
  items: OrderItemResponse[];
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;

  constructor(order: Order) {
    this.id = order.id;
    this.customerId = order.customerId;
    this.description = order.description;
    this.status = order.status;
    this.items = order.items.map(item => new OrderItemResponse(item));
    this.total = order.total;
    this.version = order.version;
    this.createdAt = order.createdAt;
    this.updatedAt = order.updatedAt;
  }
}

export class OrderListResponse {
  orders: OrderResponse[];

  constructor(orders: Order[]) {
    this.orders = orders.map(order => new OrderResponse(order));
  }
}

export class OrderItemDto {
  productId: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export class OrderDto {
  id: string;
  customerId: string;
  description: string;
  status: string;
  items: OrderItemDto[];
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export class UpdateOrderRequestDto {
  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  @IsEnum(['pending', 'completed', 'cancelled'])
  status?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  @IsOptional()
  items?: OrderItemInputDto[];

  @IsNumber()
  @IsNotEmpty()
  version: number;
}

export class DeleteOrderResultDto {
  id: string;
  deleted: boolean;
}

// === ARCHIVO: api/src/infrastructure/http/orders/order-http.mapper.ts ===
import { Injectable } from '@nestjs/common';
import { Order, OrderItem, CreateOrderCommand, UpdateOrderInput } from '../../../domain/orders/order.model';
import { CreateOrderRequestDto as CreateOrderRequest, UpdateOrderRequestDto as UpdateOrderRequest, OrderResponse, OrderListResponse, OrderItemResponse } from './orders.dto';

@Injectable()
export class OrderHttpMapper {
  toCreateOrderCommand(request: CreateOrderRequest): CreateOrderCommand {
    return {
      customerId: request.customerId,
      description: request.description,
      items: request.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
    };
  }

  toUpdateOrderInput(request: UpdateOrderRequest): UpdateOrderInput {
    return {
      description: request.description,
      status: request.status,
      items: request.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
      version: request.version,
    };
  }

  toOrderResponse(order: Order): OrderResponse {
    return {
      id: order.id,
      customerId: order.customerId,
      description: order.description,
      status: order.status,
      items: order.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.lineTotal,
      })),
      total: order.total,
      version: order.version,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }

  toOrderListResponse(orders: Order[]): OrderListResponse {
    return orders.map(order => this.toOrderResponse(order));
  }

  toOrderItemResponse(item: OrderItem): OrderItemResponse {
    return {
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      lineTotal: item.lineTotal,
    };
  }

  toDeleteOrderResponse(id: string, deleted: boolean): { id: string; deleted: boolean } {
    return { id, deleted };
  }
}

// === ARCHIVO: api/src/infrastructure/http/orders/orders.controller.ts ===
import { Controller, Post, Get, Put, Delete, Body, Param, HttpCode, HttpStatus, UseFilters } from '@nestjs/common';
import { CreateOrderService } from '../../../application/orders/create-order.service';
import { ListOrdersService } from '../../../application/orders/list-orders.service';
import { OrderEditor } from '../../../application/orders/order-editor.service';
import { DeleteOrderService } from '../../../application/orders/delete-order.service';
import { OrderHttpMapper } from './order-http.mapper';
import { CreateOrderRequestDto as CreateOrderRequest, UpdateOrderRequestDto as UpdateOrderRequest } from './orders.dto';
import { OrderErrorFilter } from './order-error.filter';

@Controller('orders')
@UseFilters(OrderErrorFilter)
export class OrdersController {
  constructor(
    private readonly createOrderService: CreateOrderService,
    private readonly listOrdersService: ListOrdersService,
    private readonly orderEditor: OrderEditor,
    private readonly deleteOrderService: DeleteOrderService,
    private readonly mapper: OrderHttpMapper,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createOrder(@Body() request: CreateOrderRequest) {
    const command = this.mapper.toCreateOrderCommand(request);
    const order = await this.createOrderService.execute(command);
    return this.mapper.toOrderResponse(order);
  }

  @Get()
  async listOrders() {
    const orders = await this.listOrdersService.execute();
    return this.mapper.toOrderListResponse(orders);
  }

  @Get(':id')
  async getOrder(@Param('id') id: string) {
    const order = await this.orderEditor.get(id);
    return this.mapper.toOrderResponse(order);
  }

  @Put(':id')
  async updateOrder(@Param('id') id: string, @Body() request: UpdateOrderRequest) {
    const input = this.mapper.toUpdateOrderInput(request);
    const order = await this.orderEditor.update(id, input, request.version);
    return this.mapper.toOrderResponse(order);
  }

  @Delete(':id')
  async deleteOrder(@Param('id') id: string) {
    await this.deleteOrderService.execute(id);
    return this.mapper.toDeleteOrderResponse(id, true);
  }
}

// === ARCHIVO: api/src/infrastructure/http/orders/order-error.filter.ts ===
import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { OrderError as OrderValidationError, OrderNotFoundError, OrderConflictError, OrderError as OrderNotDeletableError, OrderError as OrderStorageError, OrderError as OrderUnavailableError } from '../../../domain/orders/order-errors';

@Catch(
  OrderValidationError,
  OrderNotFoundError,
  OrderConflictError,
  OrderNotDeletableError,
  OrderStorageError,
  OrderUnavailableError,
)
export class OrderErrorFilter implements ExceptionFilter {
  catch(exception: Error, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let statusCode: HttpStatus;
    let message: string;

    if (exception instanceof OrderValidationError) {
      statusCode = HttpStatus.BAD_REQUEST;
      message = exception.message;
    } else if (exception instanceof OrderNotFoundError) {
      statusCode = HttpStatus.NOT_FOUND;
      message = exception.message;
    } else if (exception instanceof OrderConflictError || exception instanceof OrderNotDeletableError) {
      statusCode = HttpStatus.CONFLICT;
      message = exception.message;
    } else if (exception instanceof OrderStorageError || exception instanceof OrderUnavailableError) {
      statusCode = HttpStatus.SERVICE_UNAVAILABLE;
      message = 'Service unavailable';
    } else {
      statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal server error';
    }

    response.status(statusCode).json({
      statusCode,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}

// === ARCHIVO: api/src/main.ts ===
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { OrderErrorFilter } from './infrastructure/http/orders/order-error.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.useGlobalFilters(new OrderErrorFilter());

  app.enableCors({
    origin: '*',
    methods: 'GET,POST,PUT,DELETE',
    allowedHeaders: 'Content-Type,Authorization',
  });

  await app.listen(3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap().catch(err => {
  console.error('Failed to start application:', err);
  process.exit(1);
});

// === ARCHIVO: api/src/app.module.ts ===
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OrdersModule } from './orders/orders.module';
import { DynamoDBModule } from './dynamodb/dynamodb.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    DynamoDBModule,
    OrdersModule,
  ],
})
export class AppModule {}

// === ARCHIVO: api/src/orders/orders.service.ts ===
import { Injectable, Inject } from '@nestjs/common';
import { OrderWriter } from '../domain/orders/ports/order-writer.port';
import { OrderReader } from '../domain/orders/ports/order-reader.port';
import { OrderEditStore } from '../domain/orders/ports/order-edit-store.port';
import { OrderDeletionStore } from '../domain/orders/ports/order-deletion-store.port';
import { Order } from '../domain/orders/order.model';
import { OrderReadConsistencyContext } from '../domain/orders/order-read-consistency.model';
import { OrderReadConsistencyResult } from '../domain/orders/order-read-consistency.model';
import { UpdateOrderRequest } from '../domain/orders/order.model';
import { DeleteOrderResult } from '../domain/orders/order.model';
import { OrderItem } from '../domain/orders/order.model';

@Injectable()
export class OrdersService {
  constructor(
    @Inject('OrderWriter') private readonly orderWriter: OrderWriter,
    @Inject('OrderReader') private readonly orderReader: OrderReader,
    @Inject('OrderEditStore') private readonly orderEditStore: OrderEditStore,
    @Inject('OrderDeletionStore') private readonly orderDeletionStore: OrderDeletionStore,
  ) {}

  async createOrder(order: Order): Promise<Order> {
    await this.orderWriter.save(order);
    return order;
  }

  async listOrders(consistencyContext?: OrderReadConsistencyContext, limit: number = 10): Promise<Order[]> {
    const context = consistencyContext || new OrderReadConsistencyContext('eventual', 'listOrders');
    const result = await this.orderReader.listOrders(context, limit);
    return result.orders;
  }

  async getOrder(orderId: string, consistencyContext?: OrderReadConsistencyContext): Promise<Order | null> {
    const context = consistencyContext || new OrderReadConsistencyContext('eventual', 'getOrder');
    const result = await this.orderReader.getOrder(orderId, context);
    return result;
  }

  async updateOrder(orderId: string, updateRequest: UpdateOrderRequest, expectedVersion: number): Promise<Order> {
    const existingOrder = await this.orderEditStore.getById(orderId);
    if (!existingOrder) {
      throw new Error('Order not found');
    }

    const updatedOrder = new Order({
      ...existingOrder,
      description: updateRequest.description,
      status: updateRequest.status,
      items: updateRequest.items.map(item => new OrderItem(item)),
      version: expectedVersion + 1,
      updatedAt: new Date().toISOString(),
    });

    await this.orderEditStore.update(updatedOrder, expectedVersion);
    return updatedOrder;
  }

  async deleteOrder(orderId: string): Promise<DeleteOrderResult> {
    const deleted = await this.orderDeletionStore.deleteIfStatus(orderId, OrderStatus.PENDING);
    return new DeleteOrderResult({ id: orderId, deleted });
  }
}

// === ARCHIVO: client/src/main.tsx ===
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz para montar la aplicación.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "@tanstack/react-query": "5.108.7",
    "eslint": "10.17.0",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "vitest": "4.0.18"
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

// === ARCHIVO: client/src/features/orders/model/order.ts ===
/**
 * Modelos del contrato HTTP de ordenes.
 *
 * Estos tipos son la frontera entre la interfaz y la API: no contienen
 * referencias a DynamoDB, SDK de AWS ni detalles de infraestructura.
 */

export interface OrderItemInput {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderRequest {
  customerId: string;
  description: string;
  items: OrderItemInput[];
}

export type CreateOrderInput = CreateOrderRequest;

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  customerId: string;
  description: string;
  status: string;
  items: OrderItem[];
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateOrderRequest {
  description: string;
  status: string;
  items: OrderItemInput[];
  version: number;
}

export type UpdateOrderInput = UpdateOrderRequest;

export interface DeleteOrderResult {
  id: string;
  deleted: boolean;
}

/** Estados conocidos por la interfaz; el contrato mantiene `status` abierto. */
export const ORDER_STATUS_OPTIONS = [
  'PENDING',
  'CONFIRMED',
  'PREPARING',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
] as const;

export type KnownOrderStatus = (typeof ORDER_STATUS_OPTIONS)[number];
export type OrderStatus = KnownOrderStatus;

/** Calcula un subtotal local solo para previsualizacion; el total oficial lo calcula la API. */
export function calculateItemsPreviewTotal(items: readonly OrderItemInput[]): number {
  return items.reduce((total, item) => {
    const quantity = Number.isFinite(item.quantity) ? item.quantity : 0;
    const unitPrice = Number.isFinite(item.unitPrice) ? item.unitPrice : 0;
    return total + quantity * unitPrice;
  }, 0);
}

export function isOrderItemInput(value: unknown): value is OrderItemInput {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.productId === 'string' &&
    typeof candidate.quantity === 'number' &&
    typeof candidate.unitPrice === 'number'
  );
}

// === ARCHIVO: client/src/features/orders/api/orders-api.port.ts ===
import type {
  CreateOrderRequest,
  DeleteOrderResult,
  Order,
  UpdateOrderRequest,
} from '../model/order';

/** Opciones transversales que no forman parte del cuerpo de las operaciones. */
export interface OrdersApiRequestOptions {
  /** Permite cancelar la peticion cuando el componente se desmonta o cambia la seleccion. */
  signal?: AbortSignal;
}

/**
 * Puerto de salida del feature de ordenes.
 *
 * Los componentes dependen de esta abstraccion y no de fetch, de una URL
 * concreta ni de un SDK de persistencia. Las cinco operaciones representan
 * exactamente el contrato HTTP publicado por la API.
 */
export interface OrdersApi {
  createOrder(
    request: CreateOrderRequest,
    options?: OrdersApiRequestOptions,
  ): Promise<Order>;

  listOrders(options?: OrdersApiRequestOptions): Promise<Order[]>;

  getOrder(id: string, options?: OrdersApiRequestOptions): Promise<Order>;

  updateOrder(
    id: string,
    request: UpdateOrderRequest,
    options?: OrdersApiRequestOptions,
  ): Promise<Order>;

  deleteOrder(
    id: string,
    options?: OrdersApiRequestOptions,
  ): Promise<DeleteOrderResult>;
}

/** Alias utiles para expresar el rol del puerto en pruebas y adaptadores. */
export type OrdersApiPort = OrdersApi;
export type OrdersApiClient = OrdersApi;

// === ARCHIVO: client/src/features/orders/api/api-error.ts ===
/** Representacion del cuerpo problem+json que puede devolver la API. */
export interface ApiProblem {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  code?: string;
  [extension: string]: unknown;
}

export type ApiClientErrorKind =
  | 'http'
  | 'network'
  | 'timeout'
  | 'cancelled'
  | 'invalid-response';

export interface ApiClientErrorInit {
  message: string;
  code?: string;
  status?: number;
  kind?: ApiClientErrorKind;
  problem?: ApiProblem;
  retryable?: boolean;
  cause?: unknown;
}

/**
 * Error uniforme de la capa HTTP.
 *
 * Conserva el estado y el codigo para que la UI decida si debe recargar,
 * reintentar o mostrar un mensaje. El mensaje ya es seguro para presentar.
 */
export class ApiClientError extends Error {
  readonly code: string;
  readonly status: number;
  readonly kind: ApiClientErrorKind;
  readonly problem?: ApiProblem;
  readonly retryable: boolean;
  readonly cause?: unknown;

  constructor(init: ApiClientErrorInit) {
    super(init.message);
    Object.setPrototypeOf(this, new.target.prototype);

    this.name = 'ApiClientError';
    this.code = init.code ?? 'API_CLIENT_ERROR';
    this.status = init.status ?? 0;
    this.kind = init.kind ?? 'http';
    this.problem = init.problem;
    this.cause = init.cause;
    this.retryable =
      init.retryable ??
      (this.status === 0 ||
        this.status === 408 ||
        this.status === 429 ||
        this.status >= 500);
  }

  get safeMessage(): string {
    return this.message;
  }

  get isConflict(): boolean {
    return this.status === 409;
  }

  get isUnavailable(): boolean {
    return this.status === 503;
  }
}

export function isApiClientError(error: unknown): error is ApiClientError {
  return error instanceof ApiClientError;
}

export function toUserMessage(
  error: unknown,
  fallback = 'No fue posible completar la operacion. Intenta nuevamente.',
): string {
  if (isApiClientError(error) && error.safeMessage.trim().length > 0) {
    return error.safeMessage;
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallback;
}

/** Alias cortos para consumidores que prefieren nombrar el error por su capa. */
export { ApiClientError as ApiError, ApiClientError as OrdersApiError };

// === ARCHIVO: client/src/shared/config/api-config.ts ===
/**
 * Configuracion publica del cliente HTTP.
 *
 * Solo se lee una URL publica. Las credenciales, claves de AWS y cualquier
 * secreto deben permanecer en el servidor y nunca llegan al bundle del navegador.
 */

export const DEFAULT_API_BASE_URL = 'http://localhost:3000';
export const DEFAULT_API_TIMEOUT_MS = 10_000;

function normalizeBaseUrl(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return DEFAULT_API_BASE_URL;
  }

  const withoutTrailingSlash = trimmed.replace(/\/+$/, '');

  try {
    const parsed = new URL(withoutTrailingSlash);
    const isHttp = parsed.protocol === 'http:' || parsed.protocol === 'https:';

    if (!isHttp || parsed.username.length > 0 || parsed.password.length > 0) {
      return null;
    }

    return withoutTrailingSlash;
  } catch {
    return null;
  }
}

/**
 * Resuelve la URL base desde un argumento explicito o VITE_API_BASE_URL.
 * Un valor ausente o invalido vuelve al endpoint local del contrato.
 */
export function resolveApiBaseUrl(explicitBaseUrl?: string): string {
  const environmentBaseUrl =
    typeof import.meta.env.VITE_API_BASE_URL === 'string'
      ? import.meta.env.VITE_API_BASE_URL
      : undefined;

  const candidate = explicitBaseUrl ?? environmentBaseUrl ?? DEFAULT_API_BASE_URL;
  const normalized = normalizeBaseUrl(candidate);

  if (normalized === null) {
    console.warn(
      'La URL publica de la API no es valida; se usara el endpoint local por defecto.',
    );
    return DEFAULT_API_BASE_URL;
  }

  return normalized;
}

export const API_BASE_URL = resolveApiBaseUrl();

export const apiConfig = {
  baseUrl: API_BASE_URL,
  timeoutMs: DEFAULT_API_TIMEOUT_MS,
} as const;

// === ARCHIVO: client/src/features/orders/api/http-orders-api.ts ===
import { ApiClientError, isApiClientError, type ApiProblem } from './api-error';
import type { OrdersApi, OrdersApiRequestOptions } from './orders-api.port';
import type {
  CreateOrderRequest,
  DeleteOrderResult,
  Order,
  UpdateOrderRequest,
} from '../model/order';
import { DEFAULT_API_TIMEOUT_MS, resolveApiBaseUrl } from '../../../shared/config/api-config';

export interface HttpOrdersApiOptions {
  baseUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

/**
 * Adaptador HTTP del puerto OrdersApi.
 *
 * Centraliza serializacion, timeout, cancelacion, parseo de errores y
 * conversion de fallos de red para que los componentes no repitan esa logica.
 */
export class HttpOrdersApi implements OrdersApi {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof fetch;

  constructor(
    baseUrlOrOptions: string | HttpOrdersApiOptions = resolveApiBaseUrl(),
    options: HttpOrdersApiOptions = {},
  ) {
    const resolvedOptions: HttpOrdersApiOptions =
      typeof baseUrlOrOptions === 'string'
        ? { ...options, baseUrl: baseUrlOrOptions }
        : baseUrlOrOptions;

    this.baseUrl = resolveApiBaseUrl(resolvedOptions.baseUrl);
    this.timeoutMs =
      resolvedOptions.timeoutMs !== undefined &&
      Number.isFinite(resolvedOptions.timeoutMs) &&
      resolvedOptions.timeoutMs > 0
        ? resolvedOptions.timeoutMs
        : DEFAULT_API_TIMEOUT_MS;
    this.fetchImpl =
      resolvedOptions.fetchImpl ?? ((input, init) => fetch(input, init));
  }

  createOrder(
    request: CreateOrderRequest,
    options?: OrdersApiRequestOptions,
  ): Promise<Order> {
    return this.request<Order>(
      '/orders',
      {
        method: 'POST',
        body: JSON.stringify(request),
      },
      options,
    );
  }

  listOrders(options?: OrdersApiRequestOptions): Promise<Order[]> {
    return this.request<Order[]>('/orders', { method: 'GET' }, options);
  }

  getOrder(id: string, options?: OrdersApiRequestOptions): Promise<Order> {
    return this.request<Order>(
      `/orders/${encodeURIComponent(id)}`,
      { method: 'GET' },
      options,
    );
  }

  updateOrder(
    id: string,
    request: UpdateOrderRequest,
    options?: OrdersApiRequestOptions,
  ): Promise<Order> {
    return this.request<Order>(
      `/orders/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        body: JSON.stringify(request),
      },
      options,
    );
  }

  deleteOrder(
    id: string,
    options?: OrdersApiRequestOptions,
  ): Promise<DeleteOrderResult> {
    return this.request<DeleteOrderResult>(
      `/orders/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      options,
    );
  }

  private buildUrl(path: string): string {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${this.baseUrl}${normalizedPath}`;
  }

  private async request<T>(
    path: string,
    init: RequestInit,
    options: OrdersApiRequestOptions = {},
  ): Promise<T> {
    const controller = new AbortController();
    const externalSignal = options.signal ?? init.signal ?? undefined;
    let didTimeout = false;

    const timeoutId = setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, this.timeoutMs);

    const abortFromCaller = () => controller.abort();

    if (externalSignal) {
      if (externalSignal.aborted) {
        controller.abort();
      } else {
        externalSignal.addEventListener('abort', abortFromCaller, { once: true });
      }
    }

    try {
      const headers = new Headers(init.headers);
      if (!headers.has('Accept')) {
        headers.set('Accept', 'application/json');
      }
      if (init.body !== undefined && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
      }

      const response = await this.fetchImpl(this.buildUrl(path), {
        ...init,
        headers,
        signal: controller.signal,
      });

      const payload = await readResponsePayload(response);

      if (!response.ok) {
        throw createHttpError(response.status, payload);
      }

      return payload as T;
    } catch (error) {
      if (isApiClientError(error)) {
        throw error;
      }

      if (isAbortError(error) || controller.signal.aborted) {
        if (didTimeout) {
          throw new ApiClientError({
            kind: 'timeout',
            code: 'REQUEST_TIMEOUT',
            status: 0,
            message:
              'La API tardo demasiado en responder. Conserva tus datos y vuelve a intentarlo.',
            retryable: true,
            cause: error,
          });
        }

        throw new ApiClientError({
          kind: 'cancelled',
          code: 'REQUEST_CANCELLED',
          status: 0,
          message: 'La solicitud fue cancelada antes de completarse.',
          retryable: true,
          cause: error,
        });
      }

      throw new ApiClientError({
        kind: 'network',
        code: 'NETWORK_ERROR',
        status: 0,
        message:
          'No fue posible comunicarse con la API. Verifica la conexion y vuelve a intentarlo.',
        retryable: true,
        cause: error,
      });
    } finally {
      clearTimeout(timeoutId);
      externalSignal?.removeEventListener('abort', abortFromCaller);
    }
  }
}

async function readResponsePayload(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return undefined;
  }

  const text = await response.text();
  if (text.length === 0) {
    return undefined;
  }

  const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
  const looksLikeJson = text.startsWith('{') || text.startsWith('[');

  if (contentType.includes('json') || looksLikeJson) {
    try {
      return JSON.parse(text) as unknown;
    } catch (error) {
      if (response.ok) {
        throw new ApiClientError({
          kind: 'invalid-response',
          code: 'INVALID_JSON',
          status: response.status,
          message: 'La API devolvio una respuesta que no se pudo interpretar.',
          retryable: false,
          cause: error,
        });
      }

      return text;
    }
  }

  return text;
}

function createHttpError(status: number, payload: unknown): ApiClientError {
  const problem = isRecord(payload) ? (payload as ApiProblem) : undefined;
  const problemCode =
    problem && typeof problem.code === 'string' && problem.code.trim().length > 0
      ? problem.code
      : undefined;

  const problemDetail =
    problem && typeof problem.detail === 'string' && problem.detail.trim().length > 0
      ? problem.detail
      : undefined;

  const problemTitle =
    problem && typeof problem.title === 'string' && problem.title.trim().length > 0
      ? problem.title
      : undefined;

  return new ApiClientError({
    kind: 'http',
    status,
    code: problemCode ?? `HTTP_${status}`,
    problem,
    message: problemDetail ?? problemTitle ?? fallbackMessageForStatus(status),
    retryable:
      status === 408 || status === 429 || status === 503 || status >= 500,
  });
}

function fallbackMessageForStatus(status: number): string {
  switch (status) {
    case 400:
      return 'Revisa los datos de la orden: la API no acepto la solicitud.';
    case 401:
      return 'La sesion no es valida. Vuelve a autenticarte para continuar.';
    case 403:
      return 'No tienes permisos para realizar esta operacion.';
    case 404:
      return 'La orden solicitada no existe o ya fue eliminada.';
    case 409:
      return 'La orden cambio en el servidor. Recargala antes de volver a guardar.';
    case 408:
      return 'La solicitud agoto el tiempo de espera. Puedes intentarlo otra vez.';
    case 429:
      return 'Hay demasiadas solicitudes en curso. Espera un momento y reintenta.';
    case 503:
      return 'El servicio no esta disponible temporalmente. Conserva tus datos y reintenta.';
    default:
      return status >= 500
        ? 'La API encontro un error interno. Intenta nuevamente en unos momentos.'
        : 'No fue posible completar la operacion con la respuesta de la API.';
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isAbortError(error: unknown): boolean {
  return (
    (error instanceof Error && error.name === 'AbortError') ||
    (isRecord(error) && error.name === 'AbortError')
  );
}

// === ARCHIVO: client/src/app/OrdersPage.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';

export interface OrderItemInput {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderRequest {
  customerId: string;
  description: string;
  items: OrderItemInput[];
}

export interface OrderItem extends OrderItemInput {
  lineTotal: number;
}

export interface Order {
  id: string;
  customerId: string;
  description: string;
  status: string;
  items: OrderItem[];
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateOrderRequest {
  description: string;
  status: string;
  items: OrderItemInput[];
  version: number;
}

export interface DeleteOrderResult {
  id: string;
  deleted: boolean;
}

export interface OrdersApi {
  createOrder(request: CreateOrderRequest): Promise<Order>;
  listOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order>;
  updateOrder(id: string, request: UpdateOrderRequest): Promise<Order>;
  deleteOrder(id: string): Promise<DeleteOrderResult>;
}

export interface OrdersPageProps {
  api?: OrdersApi | null;
  ordersApi?: OrdersApi | null;
  [key: string]: unknown;
}

interface ItemDraft {
  productId: string;
  quantity: string;
  unitPrice: string;
}

interface OrderDraft {
  customerId: string;
  description: string;
  status: string;
  items: ItemDraft[];
  version: number;
}

interface OrderItemsFieldsProps {
  items: ItemDraft[];
  onChange: (items: ItemDraft[]) => void;
  idPrefix: string;
  disabled?: boolean;
}

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ||
  'http://localhost:3000';

const ORDER_STATUSES: readonly string[] = [
  'PENDING',
  'CONFIRMED',
  'IN_PROGRESS',
  'COMPLETED',
  'CANCELLED',
];

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  IN_PROGRESS: 'En preparación',
  COMPLETED: 'Completada',
  CANCELLED: 'Cancelada',
};

const currencyFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

class HttpOrdersError extends Error {
  readonly status: number;
  readonly payload: unknown;

  constructor(status: number, message: string, payload?: unknown) {
    super(message);
    this.name = 'HttpOrdersError';
    this.status = status;
    this.payload = payload;
  }
}

function createEmptyItem(): ItemDraft {
  return { productId: '', quantity: '1', unitPrice: '' };
}

function createEmptyDraft(): OrderDraft {
  return {
    customerId: '',
    description: '',
    status: 'PENDING',
    items: [createEmptyItem()],
    version: 0,
  };
}

function draftFromOrder(order: Order): OrderDraft {
  return {
    customerId: order.customerId,
    description: order.description,
    status: order.status,
    version: order.version,
    items:
      order.items.length > 0
        ? order.items.map((item) => ({
            productId: item.productId,
            quantity: String(item.quantity),
            unitPrice: String(item.unitPrice),
          }))
        : [createEmptyItem()],
  };
}

function statusLabel(status: string): string {
  if (!status) {
    return 'Sin estado';
  }
  return STATUS_LABELS[status] ?? status.replace(/_/g, ' ').toLowerCase();
}

function formatCurrency(value: number): string {
  return currencyFormatter.format(Number.isFinite(value) ? value : 0);
}

function formatDate(value: string): string {
  if (!value) {
    return 'Fecha no disponible';
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }
  return fallback;
}

function describeRequestError(error: unknown, fallback: string): string {
  if (error instanceof HttpOrdersError) {
    if (error.status === 0) {
      return 'No fue posible conectar con el servicio de órdenes. Revisa la conexión y vuelve a intentarlo.';
    }
    if (error.status === 503) {
      return 'El servicio no está disponible temporalmente. Los datos del formulario se conservaron para que puedas reintentar.';
    }
  }
  return toErrorMessage(error, fallback);
}

function calculateDraftTotal(items: ItemDraft[]): number {
  return items.reduce((total, item) => {
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice);
    if (
      !Number.isFinite(quantity) ||
      !Number.isFinite(unitPrice) ||
      quantity <= 0 ||
      unitPrice < 0
    ) {
      return total;
    }
    return total + quantity * unitPrice;
  }, 0);
}

function toItemInputs(items: ItemDraft[]): OrderItemInput[] {
  if (items.length === 0) {
    throw new Error('Agrega al menos un ítem a la orden.');
  }

  return items.map((item, index) => {
    const position = index + 1;
    const productId = item.productId.trim();
    if (!productId) {
      throw new Error(`Indica el producto del ítem ${position}.`);
    }
    if (item.quantity.trim() === '') {
      throw new Error(`Indica la cantidad del ítem ${position}.`);
    }
    const quantity = Number(item.quantity);
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error(`La cantidad del ítem ${position} debe ser un entero mayor que cero.`);
    }
    if (item.unitPrice.trim() === '') {
      throw new Error(`Indica el precio unitario del ítem ${position}.`);
    }
    const unitPrice = Number(item.unitPrice);
    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      throw new Error(`El precio unitario del ítem ${position} no es válido.`);
    }
    return { productId, quantity, unitPrice };
  });
}

function buildCreatePayload(draft: OrderDraft): CreateOrderRequest {
  const customerId = draft.customerId.trim();
  const description = draft.description.trim();
  if (!customerId) {
    throw new Error('Indica el identificador del cliente.');
  }
  if (description.length < 3) {
    throw new Error('Escribe una descripción de al menos tres caracteres.');
  }
  return {
    customerId,
    description,
    items: toItemInputs(draft.items),
  };
}

function buildUpdatePayload(draft: OrderDraft): UpdateOrderRequest {
  const description = draft.description.trim();
  if (description.length < 3) {
    throw new Error('Escribe una descripción de al menos tres caracteres.');
  }
  if (!draft.status.trim()) {
    throw new Error('Selecciona un estado para la orden.');
  }
  return {
    description,
    status: draft.status,
    items: toItemInputs(draft.items),
    version: draft.version,
  };
}

function messageFromPayload(payload: unknown, fallback: string): string {
  if (typeof payload === 'string' && payload.trim()) {
    return payload;
  }
  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    for (const key of ['message', 'detail', 'error']) {
      const value = record[key];
      if (typeof value === 'string' && value.trim()) {
        return value;
      }
      if (Array.isArray(value)) {
        const messages = value.filter((entry): entry is string => typeof entry === 'string');
        if (messages.length > 0) {
          return messages.join(', ');
        }
      }
    }
  }
  return fallback;
}

async function parseResponseBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) {
    return null;
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');
  if (init.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  } catch (error) {
    throw new HttpOrdersError(
      0,
      'No fue posible establecer comunicación con el servicio de órdenes.',
      error,
    );
  }

  const payload = await parseResponseBody(response);
  if (!response.ok) {
    throw new HttpOrdersError(
      response.status,
      messageFromPayload(payload, `La solicitud falló con estado ${response.status}.`),
      payload,
    );
  }
  return payload as T;
}

const httpOrdersApi: OrdersApi = {
  createOrder(requestBody) {
    return request<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(requestBody),
    });
  },
  listOrders() {
    return request<Order[]>('/orders', { method: 'GET' });
  },
  getOrder(id) {
    return request<Order>(`/orders/${encodeURIComponent(id)}`, { method: 'GET' });
  },
  updateOrder(id, requestBody) {
    return request<Order>(`/orders/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(requestBody),
    });
  },
  deleteOrder(id) {
    return request<DeleteOrderResult>(`/orders/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};

function StatusBadge({ status }: { status: string }) {
  const normalized = status.trim().toUpperCase();
  const tones: Record<string, string> = {
    PENDING: 'warning',
    CONFIRMED: 'info',
    IN_PROGRESS: 'info',
    COMPLETED: 'success',
    CANCELLED: 'danger',
  };
  const tone = tones[normalized] ?? 'neutral';
  return <span className={`status-badge status-badge--${tone}`}>{statusLabel(status)}</span>;
}

function InlineError({
  message,
  onRetry,
  retryLabel = 'Reintentar',
}: {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}) {
  return (
    <div className="inline-error" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="button button--small button--secondary" onClick={onRetry}>
          {retryLabel}
        </button>
      )}
    </div>
  );
}

function OrderItemsFields({
  items,
  onChange,
  idPrefix,
  disabled = false,
}: OrderItemsFieldsProps) {
  const updateItem = (index: number, patch: Partial<ItemDraft>) => {
    onChange(items.map((item, current) => (current === index ? { ...item, ...patch } : item)));
  };

  return (
    <fieldset className="items-editor" disabled={disabled}>
      <legend>Ítems de la orden</legend>
      <div className="items-editor__list">
        {items.map((item, index) => {
          const quantity = Number(item.quantity);
          const unitPrice = Number(item.unitPrice);
          const lineTotal =
            Number.isFinite(quantity) && Number.isFinite(unitPrice) && quantity > 0 && unitPrice >= 0
              ? quantity * unitPrice
              : 0;
          const productId = `${idPrefix}-product-${index}`;
          const quantityId = `${idPrefix}-quantity-${index}`;
          const priceId = `${idPrefix}-price-${index}`;

          return (
            <div className="item-card" key={`${idPrefix}-${index}`}>
              <div className="item-card__header">
                <span>Ítem {index + 1}</span>
                <button
                  type="button"
                  className="button button--small button--quiet"
                  onClick={() => onChange(items.filter((_, current) => current !== index))}
                  disabled={disabled || items.length === 1}
                  aria-label={`Quitar ítem ${index + 1}`}
                >
                  Quitar
                </button>
              </div>
              <div className="item-grid">
                <div className="field field--product">
                  <label htmlFor={productId}>Producto</label>
                  <input
                    id={productId}
                    type="text"
                    value={item.productId}
                    onChange={(event) => updateItem(index, { productId: event.target.value })}
                    placeholder="Ej. producto-001"
                    autoComplete="off"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor={quantityId}>Cantidad</label>
                  <input
                    id={quantityId}
                    type="number"
                    min="1"
                    step="1"
                    inputMode="numeric"
                    value={item.quantity}
                    onChange={(event) => updateItem(index, { quantity: event.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor={priceId}>Precio unitario</label>
                  <input
                    id={priceId}
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    value={item.unitPrice}
                    onChange={(event) => updateItem(index, { unitPrice: event.target.value })}
                    placeholder="0.00"
                    required
                  />
                </div>
                <div className="line-total">
                  <span>Subtotal</span>
                  <output aria-label={`Subtotal del ítem ${index + 1}`}>
                    {formatCurrency(lineTotal)}
                  </output>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        className="button button--secondary button--small"
        onClick={() => onChange([...items, createEmptyItem()])}
        disabled={disabled}
      >
        Agregar ítem
      </button>
    </fieldset>
  );
}

export function OrdersPage({ api, ordersApi }: OrdersPageProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrdersPage');
}

const pageStyles = `
.orders-page {
  --ink: #172033;
  --muted: #5d687b;
  --line: #d9dfeb;
  --surface: #ffffff;
  --canvas: #f3f6fb;
  --primary: #3157d5;
  --primary-dark: #2443aa;
  --danger: #b42318;
  min-height: 100vh;
  padding: clamp(1rem, 3vw, 2.5rem);
  color: var(--ink);
  background: var(--canvas);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  line-height: 1.5;
}
.orders-page *, .orders-page *::before, .orders-page *::after { box-sizing: border-box; }
.orders-page button, .orders-page input, .orders-page textarea, .orders-page select { font: inherit; }
.orders-page button { touch-action: manipulation; }
.orders-page h1, .orders-page h2, .orders-page h3, .orders-page p { margin-top: 0; }
.orders-page h1 { margin-bottom: .4rem; font-size: clamp(1.8rem, 4vw, 2.7rem); line-height: 1.1; }
.orders-page h2 { margin-bottom: 0; font-size: 1.25rem; }
.orders-page h2:focus { outline: none; }
.orders-page h2:focus-visible { outline: 3px solid #8aa5ff; outline-offset: 4px; border-radius: .25rem; }
.hero, .workspace, .notice { width: min(100%, 1440px); margin-inline: auto; }
.hero { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; margin-bottom: 1.5rem; }
.hero__description { max-width: 65ch; margin-bottom: 0; color: var(--muted); }
.eyebrow, .section-kicker { margin-bottom: .3rem; color: var(--primary); font-size: .74rem; font-weight: 800; letter-spacing: .11em; text-transform: uppercase; }
.hero__metric { display: grid; flex: 0 0 auto; min-width: 9rem; padding: 1rem 1.25rem; border: 1px solid var(--line); border-radius: 1rem; background: var(--surface); text-align: center; }
.hero__metric strong { font-size: 2rem; line-height: 1.1; }
.hero__metric span { color: var(--muted); font-size: .82rem; }
.workspace { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; align-items: start; }
.panel { min-width: 0; padding: clamp(1rem, 2.2vw, 1.5rem); border: 1px solid var(--line); border-radius: 1rem; background: var(--surface); box-shadow: 0 8px 28px rgba(23, 32, 51, .05); }
.panel--editor { grid-column: 1 / -1; }
.panel__header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.2rem; }
.panel__header .section-kicker { margin-bottom: .15rem; }
.field { display: grid; gap: .38rem; margin-bottom: 1rem; }
.field label, .items-editor legend { font-size: .86rem; font-weight: 700; }
.field input, .field textarea, .field select { width: 100%; min-height: 2.75rem; padding: .68rem .75rem; border: 1px solid #b9c3d4; border-radius: .55rem; color: var(--ink); background: #fff; }
.field textarea { resize: vertical; }
.field input:focus, .field textarea:focus, .field select:focus { border-color: var(--primary); outline: 3px solid rgba(49, 87, 213, .16); }
.field input:disabled, .field textarea:disabled, .field select:disabled { color: #6b7280; background: #eef1f6; cursor: not-allowed; }
.items-editor { min-width: 0; margin: 0 0 1rem; padding: 0; border: 0; }
.items-editor legend { margin-bottom: .65rem; padding: 0; }
.items-editor__list { display: grid; gap: .75rem; margin-bottom: .75rem; }
.item-card { padding: .85rem; border: 1px solid var(--line); border-radius: .75rem; background: #f8faff; }
.item-card__header { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: .65rem; font-size: .82rem; font-weight: 800; }
.item-grid { display: grid; grid-template-columns: minmax(150px, 1.5fr) minmax(90px, .55fr) minmax(125px, .75fr) minmax(110px, .65fr); gap: .7rem; align-items: end; }
.item-grid .field { margin-bottom: 0; }
.line-total { display: grid; gap: .35rem; min-height: 2.75rem; align-content: center; color: var(--muted); font-size: .76rem; }
.line-total output { color: var(--ink); font-size: .9rem; font-weight: 800; }
.button { display: inline-flex; min-height: 2.7rem; align-items: center; justify-content: center; gap: .4rem; padding: .65rem 1rem; border: 1px solid transparent; border-radius: .55rem; font-weight: 750; line-height: 1.2; cursor: pointer; transition: background .15s ease, border-color .15s ease, transform .15s ease; }
.button:hover:not(:disabled) { transform: translateY(-1px); }
.button:focus-visible, .notice__close:focus-visible, .order-card:focus-visible { outline: 3px solid #8aa5ff; outline-offset: 3px; }
.button:disabled { opacity: .58; cursor: not-allowed; }
.button--primary { color: #fff; background: var(--primary); }
.button--primary:hover:not(:disabled) { background: var(--primary-dark); }
.button--secondary { border-color: #b9c3d4; color: var(--ink); background: #fff; }
.button--secondary:hover:not(:disabled) { background: #f1f4fa; }
.button--quiet { min-height: auto; padding: .25rem .4rem; color: var(--primary); background: transparent; }
.button--danger { color: #fff; background: var(--danger); }
.button--danger-quiet { border-color: #e7b4ae; color: var(--danger); background: #fff; }
.button--small { min-height: 2.25rem; padding: .45rem .7rem; font-size: .82rem; }
.form-footer { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-top: 1rem; border-top: 1px solid var(--line); }
.total-preview { display: grid; gap: .1rem; margin-bottom: 0; color: var(--muted); font-size: .8rem; }
.total-preview strong { color: var(--ink); font-size: 1.1rem; }
.order-list { display: grid; gap: .65rem; max-height: 42rem; margin: 0; padding: 0; overflow-y: auto; list-style: none; }
.order-card { display: grid; width: 100%; gap: .48rem; padding: .9rem; border: 1px solid var(--line); border-radius: .7rem; color: inherit; background: #fff; text-align: left; cursor: pointer; }
.order-card:hover { border-color: #91a7e8; background: #f8faff; }
.order-card--selected { border-color: var(--primary); box-shadow: inset 3px 0 0 var(--primary); background: #f2f5ff; }
.order-card__top, .order-card__meta { display: flex; align-items: center; justify-content: space-between; gap: .75rem; }
.order-card__id { overflow: hidden; font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: .82rem; font-weight: 800; text-overflow: ellipsis; white-space: nowrap; }
.order-card__description { overflow: hidden; font-weight: 650; text-overflow: ellipsis; white-space: nowrap; }
.order-card__meta, .order-card__date { color: var(--muted); font-size: .78rem; }
.order-card__meta strong { color: var(--ink); }
.status-badge { display: inline-flex; flex: 0 0 auto; align-items: center; padding: .22rem .5rem; border-radius: 999px; font-size: .7rem; font-weight: 800; line-height: 1.2; text-transform: capitalize; }
.status-badge--warning { color: #854a0e; background: #fef0c7; }
.status-badge--info { color: #1849a9; background: #dbeafe; }
.status-badge--success { color: #05603a; background: #d1fadf; }
.status-badge--danger { color: #912018; background: #fee4e2; }
.status-badge--neutral { color: #3e4756; background: #eaecf0; }
.order-identity { display: grid; grid-template-columns: 1.4fr 1fr .45fr 1fr; gap: .75rem; margin: 0 0 1.2rem; padding: .9rem; border-radius: .7rem; background: #f6f8fc; }
.order-identity div { min-width: 0; }
.order-identity dt { color: var(--muted); font-size: .72rem; font-weight: 700; text-transform: uppercase; }
.order-identity dd { margin: .2rem 0 0; overflow-wrap: anywhere; font-size: .87rem; }
.editor-fields { display: grid; grid-template-columns: minmax(0, 1fr) minmax(180px, .32fr); gap: 1rem; }
.editor-actions, .delete-confirmation__actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .6rem; }
.form-footer--editor { align-items: flex-end; }
.inline-error { display: flex; align-items: center; justify-content: space-between; gap: .8rem; margin-bottom: 1rem; padding: .75rem .85rem; border: 1px solid #f2b8b2; border-radius: .6rem; color: #8f1d14; background: #fff1f0; }
.inline-error p { margin-bottom: 0; font-size: .86rem; }
.inline-error .button { flex: 0 0 auto; }
.notice { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.25rem; padding: .85rem 1rem; border: 1px solid #a6e3c4; border-radius: .7rem; color: #05603a; background: #ecfdf3; }
.notice__close { padding: 0 .35rem; border: 0; color: inherit; background: transparent; font-size: 1.4rem; line-height: 1; cursor: pointer; }
.empty-state, .loading-message { padding: 2rem 1rem; color: var(--muted); text-align: center; }
.empty-state h3 { margin-bottom: .35rem; color: var(--ink); font-size: 1rem; }
.empty-state p { margin-bottom: 0; }
.delete-confirmation { margin-top: 1.25rem; padding: 1rem; border: 1px solid #f0b4ad; border-radius: .75rem; background: #fff5f4; }
.delete-confirmation h3 { margin-bottom: .4rem; color: var(--danger); font-size: 1rem; }
.delete-confirmation p { margin-bottom: .9rem; font-size: .9rem; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
@media (max-width: 1050px) {
  .item-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .order-identity { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 760px) {
  .hero { align-items: flex-start; }
  .hero__metric { min-width: 7rem; padding: .75rem; }
  .workspace { grid-template-columns: minmax(0, 1fr); }
  .panel--editor { grid-column: auto; }
  .editor-fields { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .form-footer { align-items: stretch; flex-direction: column; }
  .form-footer > .button { width: 100%; }
  .editor-actions { display: grid; grid-template-columns: minmax(0, 1fr); width: 100%; }
  .order-list { max-height: none; }
}
@media (max-width: 480px) {
  .orders-page { padding: .8rem; }
  .hero { flex-direction: column; gap: .8rem; }
  .hero__metric { width: 100%; grid-template-columns: auto 1fr; align-items: center; gap: .6rem; text-align: left; }
  .item-grid { grid-template-columns: minmax(0, 1fr); }
  .order-identity { grid-template-columns: minmax(0, 1fr); }
  .panel__header { align-items: flex-start; }
  .inline-error { align-items: stretch; flex-direction: column; }
  .delete-confirmation__actions { display: grid; grid-template-columns: minmax(0, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .orders-page .button { transition: none; }
  .orders-page .button:hover:not(:disabled) { transform: none; }
}
`;

export default OrdersPage;

// === ARCHIVO: client/src/features/orders/components/CreateOrderForm.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ApiClientError } from '../api/api-error';
import { HttpOrdersApi } from '../api/http-orders-api';
import type { OrdersApi } from '../api/orders-api.port';
import type {
  CreateOrderRequest,
  Order,
  OrderItemInput,
} from '../model/order';
import { ErrorAlert } from '../../../shared/ui/ErrorAlert';
import { LoadingButton } from '../../../shared/ui/LoadingButton';

interface CreateOrderFormProps {
  onCreated(order: Order): void;
  api?: OrdersApi | null;
  ordersApi?: OrdersApi | null;
}

interface ItemDraft {
  productId: string;
  quantity: string;
  unitPrice: string;
}

interface ItemFieldErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

interface FormErrors {
  customerId?: string;
  description?: string;
  items?: string;
  itemErrors: Record<number, ItemFieldErrors>;
}

type ErrorAlertAdapterProps = {
  title: string;
  message: string;
  error?: unknown;
};

type LoadingButtonAdapterProps = {
  type?: 'button' | 'submit';
  disabled?: boolean;
  loading?: boolean;
  isLoading?: boolean;
  children?: ReactNode;
};

const ErrorAlertView = ErrorAlert as unknown as (props: ErrorAlertAdapterProps) => JSX.Element;
const LoadingButtonView = LoadingButton as unknown as (
  props: LoadingButtonAdapterProps,
) => JSX.Element;

let defaultOrdersApi: OrdersApi | null = null;

function getDefaultOrdersApi(): OrdersApi {
  if (defaultOrdersApi === null) {
    defaultOrdersApi = new HttpOrdersApi();
  }
  return defaultOrdersApi;
}

function emptyItem(): ItemDraft {
  return { productId: '', quantity: '', unitPrice: '' };
}

function itemLabel(base: string, index: number): string {
  return index === 0 ? base : `${base} ${index + 1}`;
}

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiClientError) {
    const safeMessage = error.safeMessage;
    if (typeof safeMessage === 'string' && safeMessage.trim().length > 0) {
      return safeMessage;
    }
  }
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return fallback;
}

function formatMoney(value: number): string {
  return Number.isFinite(value) ? value.toFixed(2) : '0.00';
}

function hasErrors(errors: FormErrors): boolean {
  return Boolean(
    errors.customerId ||
      errors.description ||
      errors.items ||
      Object.keys(errors.itemErrors).length > 0,
  );
}

function validateDraft(
  customerId: string,
  description: string,
  items: ItemDraft[],
): { errors: FormErrors; normalizedItems: OrderItemInput[] } {
  const errors: FormErrors = { itemErrors: {} };
  const normalizedItems: OrderItemInput[] = [];

  if (customerId.trim().length === 0) {
    errors.customerId = 'Ingresa el ID del cliente.';
  }

  if (description.trim().length < 3) {
    errors.description = 'La descripción debe tener al menos 3 caracteres.';
  }

  if (items.length === 0) {
    errors.items = 'Agrega al menos un producto a la orden.';
  }

  items.forEach((item, index) => {
    const fieldErrors: ItemFieldErrors = {};
    const productId = item.productId.trim();
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice);

    if (productId.length === 0) {
      fieldErrors.productId = 'Ingresa el producto.';
    }

    if (item.quantity.trim().length === 0 || !Number.isInteger(quantity) || quantity <= 0) {
      fieldErrors.quantity = 'La cantidad debe ser un entero mayor que cero.';
    }

    if (
      item.unitPrice.trim().length === 0 ||
      !Number.isFinite(unitPrice) ||
      unitPrice < 0
    ) {
      fieldErrors.unitPrice = 'El precio unitario debe ser un número mayor o igual que cero.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      errors.itemErrors[index] = fieldErrors;
    }

    normalizedItems.push({
      productId,
      quantity: Number.isFinite(quantity) ? quantity : 0,
      unitPrice: Number.isFinite(unitPrice) ? Math.round(unitPrice * 100) / 100 : 0,
    });
  });

  return { errors, normalizedItems };
}

export function CreateOrderForm({
  onCreated,
  api,
  ordersApi: ordersApiProp,
}: CreateOrderFormProps): JSX.Element {
  throw new Error('TODO(reto): CreateOrderForm');
}

// === ARCHIVO: client/src/features/orders/components/OrderEditorPanel.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import { ApiClientError } from '../api/api-error';
import { HttpOrdersApi } from '../api/http-orders-api';
import type { OrdersApi } from '../api/orders-api.port';
import type {
  Order,
  OrderItemInput,
  UpdateOrderRequest,
  KnownOrderStatus,
} from '../model/order';
import { ErrorAlert } from '../../../shared/ui/ErrorAlert';
import { LoadingButton } from '../../../shared/ui/LoadingButton';

interface OrderEditorPanelProps {
  orderId: string;
  onUpdated(order: Order): void;
  api?: OrdersApi | null;
  ordersApi?: OrdersApi | null;
}

interface ItemDraft {
  productId: string;
  quantity: string;
  unitPrice: string;
}

interface OrderDraft {
  customerId: string;
  description: string;
  status: string;
  items: ItemDraft[];
}

interface ItemFieldErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

interface FormErrors {
  description?: string;
  status?: string;
  items?: string;
  itemErrors: Record<number, ItemFieldErrors>;
}

type ErrorAlertAdapterProps = {
  title: string;
  message: string;
  error?: unknown;
};

type LoadingButtonAdapterProps = {
  type?: 'button' | 'submit';
  disabled?: boolean;
  loading?: boolean;
  isLoading?: boolean;
  children?: ReactNode;
};

const ErrorAlertView = ErrorAlert as unknown as (props: ErrorAlertAdapterProps) => JSX.Element;
const LoadingButtonView = LoadingButton as unknown as (
  props: LoadingButtonAdapterProps,
) => JSX.Element;

const STATUS_OPTIONS = [
  'PENDING',
  'CONFIRMED',
  'PREPARING',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
];

const CONFLICT_MESSAGE =
  'Conflicto de versión: la orden fue modificada por otra persona. Recarga la orden antes de reintentar.';

let defaultOrdersApi: OrdersApi | null = null;

function getDefaultOrdersApi(): OrdersApi {
  if (defaultOrdersApi === null) {
    defaultOrdersApi = new HttpOrdersApi();
  }
  return defaultOrdersApi;
}

function emptyItem(): ItemDraft {
  return { productId: '', quantity: '', unitPrice: '' };
}

function itemLabel(base: string, index: number): string {
  return index === 0 ? base : `${base} ${index + 1}`;
}

function toDraft(order: Order): OrderDraft {
  return {
    customerId: order.customerId,
    description: order.description,
    status: order.status,
    items:
      order.items.length > 0
        ? order.items.map((item) => ({
            productId: item.productId,
            quantity: String(item.quantity),
            unitPrice: String(item.unitPrice),
          }))
        : [emptyItem()],
  };
}

function getErrorStatus(error: unknown): number | undefined {
  if (error instanceof ApiClientError) {
    return error.status;
  }
  if (typeof error === 'object' && error !== null && 'status' in error) {
    const status = (error as { status?: unknown }).status;
    return typeof status === 'number' ? status : undefined;
  }
  return undefined;
}

function isConflictError(error: unknown): boolean {
  if (error instanceof ApiClientError && error.isConflict) {
    return true;
  }
  return getErrorStatus(error) === 409;
}

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiClientError) {
    const safeMessage = error.safeMessage;
    if (typeof safeMessage === 'string' && safeMessage.trim().length > 0) {
      return safeMessage;
    }
  }
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return fallback;
}

function hasErrors(errors: FormErrors): boolean {
  return Boolean(
    errors.description ||
      errors.status ||
      errors.items ||
      Object.keys(errors.itemErrors).length > 0,
  );
}

function validateDraft(
  description: string,
  status: string,
  items: ItemDraft[],
): { errors: FormErrors; normalizedItems: OrderItemInput[] } {
  const errors: FormErrors = { itemErrors: {} };
  const normalizedItems: OrderItemInput[] = [];

  if (description.trim().length < 3) {
    errors.description = 'La descripción debe tener al menos 3 caracteres.';
  }

  if (status.trim().length === 0) {
    errors.status = 'Selecciona un estado para la orden.';
  }

  if (items.length === 0) {
    errors.items = 'Agrega al menos un producto a la orden.';
  }

  items.forEach((item, index) => {
    const fieldErrors: ItemFieldErrors = {};
    const productId = item.productId.trim();
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice);

    if (productId.length === 0) {
      fieldErrors.productId = 'Ingresa el producto.';
    }

    if (item.quantity.trim().length === 0 || !Number.isInteger(quantity) || quantity <= 0) {
      fieldErrors.quantity = 'La cantidad debe ser un entero mayor que cero.';
    }

    if (
      item.unitPrice.trim().length === 0 ||
      !Number.isFinite(unitPrice) ||
      unitPrice < 0
    ) {
      fieldErrors.unitPrice = 'El precio unitario debe ser un número mayor o igual que cero.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      errors.itemErrors[index] = fieldErrors;
    }

    normalizedItems.push({
      productId,
      quantity: Number.isFinite(quantity) ? quantity : 0,
      unitPrice: Number.isFinite(unitPrice) ? Math.round(unitPrice * 100) / 100 : 0,
    });
  });

  return { errors, normalizedItems };
}

export function OrderEditorPanel({
  orderId,
  onUpdated,
  api,
  ordersApi: ordersApiProp,
}: OrderEditorPanelProps): JSX.Element {
  throw new Error('TODO(reto): OrderEditorPanel');
}

// === ARCHIVO: client/src/features/orders/components/DeleteOrderButton.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useEffect, useId, useRef, useState } from 'react';
import { ApiClientError } from '../api/api-error';
import { HttpOrdersApi } from '../api/http-orders-api';
import type { OrdersApi } from '../api/orders-api.port';

export interface DeleteOrderButtonProps {
  orderId: string;
  onDeleted(orderId: string): void;
  api?: OrdersApi;
  ordersApi?: OrdersApi;
}

export function DeleteOrderButton({
  orderId,
  onDeleted,
  api,
  ordersApi,
}: DeleteOrderButtonProps): JSX.Element {
  throw new Error('TODO(reto): DeleteOrderButton');
}

// === ARCHIVO: client/src/features/orders/state/orders-state.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  createContext,
  useCallback,
  useContext,
  type ReactNode,
} from 'react';
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import { ApiClientError } from '../api/api-error';
import type { OrdersApi } from '../api/orders-api.port';
import type {
  CreateOrderRequest,
  DeleteOrderResult,
  Order,
  UpdateOrderRequest,
} from '../model/order';

const ORDERS_API_UNAVAILABLE =
  'La API de ordenes no esta disponible. Recarga la pagina o intenta mas tarde.';
const LIST_ERROR_FALLBACK = 'No fue posible cargar las ordenes.';
const DETAIL_ERROR_FALLBACK = 'No fue posible cargar la orden solicitada.';

export const ordersQueryKeys = {
  all: ['orders'] as const,
  list: () => [...ordersQueryKeys.all, 'list'] as const,
  detail: (id: string) => [...ordersQueryKeys.all, 'detail', id] as const,
};

export interface OrdersStateValue {
  readonly apiAvailable: boolean;
  readonly orders: Order[];
  readonly isLoading: boolean;
  readonly isFetching: boolean;
  readonly isError: boolean;
  readonly error: unknown;
  readonly errorMessage: string | null;
  readonly refetchOrders: () => Promise<void>;
  readonly getOrder: (id: string) => Promise<Order>;
  readonly createOrder: (input: CreateOrderRequest) => Promise<Order>;
  readonly updateOrder: (id: string, input: UpdateOrderRequest) => Promise<Order>;
  readonly deleteOrder: (id: string) => Promise<DeleteOrderResult>;
  readonly isCreating: boolean;
  readonly isUpdating: boolean;
  readonly isDeleting: boolean;
  readonly createError: unknown;
  readonly updateError: unknown;
  readonly deleteError: unknown;
  readonly resetMutationErrors: () => void;
}

export interface OrdersProviderProps {
  readonly children: ReactNode;
  readonly api?: OrdersApi | null;
  readonly ordersApi?: OrdersApi | null;
  readonly queryClient?: QueryClient;
}

interface OrdersRuntimeProviderProps {
  readonly api: OrdersApi | null;
  readonly children: ReactNode;
}

const OrdersApiContext = createContext<OrdersApi | null>(null);
const OrdersStateContext = createContext<OrdersStateValue | null>(null);

function createOrdersQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: 1,
        refetchOnWindowFocus: false,
        staleTime: 10_000,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}

function requireApi(api: OrdersApi | null): OrdersApi {
  if (api === null) {
    throw new Error(ORDERS_API_UNAVAILABLE);
  }
  return api;
}

function resolveErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiClientError) {
    const safeMessage = error.safeMessage;
    if (safeMessage.trim().length > 0) {
      return safeMessage;
    }
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallback;
}

function OrdersRuntimeProvider({ api, children }: OrdersRuntimeProviderProps) {
  const queryClient = useQueryClient();

  const listQuery = useQuery({
    queryKey: ordersQueryKeys.list(),
    queryFn: ({ signal }) => requireApi(api).listOrders({ signal }),
    enabled: api!== null,
    staleTime: 15_000,
  });

  const invalidateOrders = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ordersQueryKeys.all });
  }, [queryClient]);

  const createMutation = useMutation({
    mutationFn: (input: CreateOrderRequest) => requireApi(api).createOrder(input),
    onSuccess: async (order) => {
      queryClient.setQueryData(ordersQueryKeys.detail(order.id), order);
      await invalidateOrders();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateOrderRequest }) =>
      requireApi(api).updateOrder(id, input),
    onSuccess: async (order) => {
      queryClient.setQueryData(ordersQueryKeys.detail(order.id), order);
      await invalidateOrders();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => requireApi(api).deleteOrder(id),
    onSuccess: async (result) => {
      if (result.deleted) {
        queryClient.removeQueries({ queryKey: ordersQueryKeys.detail(result.id) });
      }
      await invalidateOrders();
    },
  });

  const createOrder = useCallback(
    (input: CreateOrderRequest) => createMutation.mutateAsync(input),
    [createMutation.mutateAsync],
  );

  const updateOrder = useCallback(
    (id: string, input: UpdateOrderRequest) =>
      updateMutation.mutateAsync({ id, input }),
    [updateMutation.mutateAsync],
  );

  const deleteOrder = useCallback(
    (id: string) => deleteMutation.mutateAsync(id),
    [deleteMutation.mutateAsync],
  );

  const getOrder = useCallback(
    async (id: string) => {
      const client = requireApi(api);
      return queryClient.fetchQuery({
        queryKey: ordersQueryKeys.detail(id),
        queryFn: ({ signal }) => client.getOrder(id, { signal }),
        staleTime: 15_000,
      });
    },
    [api, queryClient],
  );

  const refetchOrders = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ordersQueryKeys.list() });
  }, [queryClient]);

  const resetMutationErrors = useCallback(() => {
    createMutation.reset();
    updateMutation.reset();
    deleteMutation.reset();
  }, [createMutation.reset, updateMutation.reset, deleteMutation.reset]);

  const listError = listQuery.error;
  const errorMessage =
    listError === null || listError === undefined
     ? null
      : resolveErrorMessage(listError, LIST_ERROR_FALLBACK);

  const value: OrdersStateValue = {
    apiAvailable: api!== null,
    orders: listQuery.data?? [],
    isLoading: listQuery.isLoading,
    isFetching: listQuery.isFetching,
    isError: listQuery.isError,
    error: listQuery.error?? null,
    errorMessage,
    refetchOrders,
    getOrder,
    createOrder,
    updateOrder,
    deleteOrder,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    createError: createMutation.error?? null,
    updateError: updateMutation.error?? null,
    deleteError: deleteMutation.error?? null,
    resetMutationErrors,
  };

  return (
    <OrdersApiContext.Provider value={api}>
      <OrdersStateContext.Provider value={value}>
        {children}
      </OrdersStateContext.Provider>
    </OrdersApiContext.Provider>
  );
}

export function OrdersProvider({
  children,
  api,
  ordersApi,
  queryClient,
}: OrdersProviderProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrdersProvider');
}

export function useOrdersApi(): OrdersApi {
  const api = useContext(OrdersApiContext);
  if (api === null) {
    throw new Error(
      'useOrdersApi debe usarse dentro de OrdersProvider con una API de ordenes configurada.',
    );
  }
  return api;
}

export function useOrdersState(): OrdersStateValue {
  const state = useContext(OrdersStateContext);
  if (state === null) {
    throw new Error('useOrdersState debe usarse dentro de OrdersProvider.');
  }
  return state;
}

export const useOrders = useOrdersState;

export function describeOrdersError(error: unknown): string {
  return resolveErrorMessage(error, DETAIL_ERROR_FALLBACK);
}

// === ARCHIVO: client/src/app/App.tsx ===
import { useMemo } from 'react';

import { OrdersPage } from './OrdersPage';
import { HttpOrdersApi } from '../features/orders/api/http-orders-api';
import type { OrdersApi } from '../features/orders/api/orders-api.port';
import { OrdersProvider } from '../features/orders/state/orders-state';

// La composicion raiz es el unico lugar que conoce el adaptador HTTP.
// La UI recibe el puerto OrdersApi y no construye URLs ni usa fetch directamente.
export function App() {
  const ordersApi = useMemo<OrdersApi>(() => new HttpOrdersApi(), []);

  return (
    <OrdersProvider api={ordersApi}>
      <div className="app-shell">
        <header className="app-shell__header">
          <h1>Ordenes</h1>
          <p>
            Crea, consulta, actualiza y elimina ordenes. Los cambios se persisten
            en el servicio y la interfaz refleja la version confirmada.
          </p>
        </header>
        <OrdersPage api={ordersApi} ordersApi={ordersApi} />
      </div>
    </OrdersProvider>
  );
}

export default App;

// === ARCHIVO: client/src/shared/ui/ErrorAlert.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useId, type CSSProperties, type ReactNode } from 'react';

export type ErrorAlertTone = 'error' | 'warning' | 'info';
export type ErrorAlertKind = 'validation' | 'conflict' | 'unavailable' | 'unknown';

export interface ErrorAlertProps {
  id?: string;
  title?: string;
  message?: string;
  error?: unknown;
  tone?: ErrorAlertTone;
  variant?: ErrorAlertTone;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
}

const toneStyles: Record<ErrorAlertTone, CSSProperties> = {
  error: {
    backgroundColor: '#fef2f2',
    borderColor: '#fca5a5',
    color: '#7f1d1d',
  },
  warning: {
    backgroundColor: '#fffbeb',
    borderColor: '#fcd34d',
    color: '#78350f',
  },
  info: {
    backgroundColor: '#eff6ff',
    borderColor: '#93c5fd',
    color: '#1e3a8a',
  },
};

function readStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  const status = (error as { status?: unknown }).status;
  return typeof status === 'number' ? status : undefined;
}

function readErrorMessage(error: unknown): string | undefined {
  if (typeof error === 'string' && error.trim().length > 0) {
    return error.trim();
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message.trim();
  }

  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  const candidate = error as {
    safeMessage?: unknown;
    detail?: unknown;
    message?: unknown;
    title?: unknown;
  };

  const values = [candidate.safeMessage, candidate.detail, candidate.message, candidate.title];
  const readableValue = values.find(
    (value): value is string => typeof value === 'string' && value.trim().length > 0,
  );

  return readableValue?.trim();
}

function resolveKind(error: unknown, title: string, message: string): ErrorAlertKind {
  const status = readStatus(error);
  const searchableText = `${title} ${message}`.toLowerCase();

  if (status === 409 || searchableText.includes('conflicto')) {
    return 'conflict';
  }

  if (
    status === 503 ||
    status === 502 ||
    status === 504 ||
    searchableText.includes('no disponible') ||
    searchableText.includes('unavailable')
  ) {
    return 'unavailable';
  }

  if (
    status === 400 ||
    status === 422 ||
    searchableText.includes('validación') ||
    searchableText.includes('validacion') ||
    searchableText.includes('revisa')
  ) {
    return 'validation';
  }

  return 'unknown';
}

function resolveTitle(kind: ErrorAlertKind): string {
  switch (kind) {
    case 'validation':
      return 'Revisa los datos de la orden';
    case 'conflict':
      return 'La orden cambió en el servidor';
    case 'unavailable':
      return 'El servicio no está disponible';
    default:
      return 'No se pudo completar la operación';
  }
}

function resolveTone(kind: ErrorAlertKind): ErrorAlertTone {
  return kind === 'validation' || kind === 'conflict' ? 'warning' : 'error';
}

export function ErrorAlert({
  id,
  title,
  message,
  error,
  tone,
  variant,
  className,
  style,
  children,
  onDismiss,
  dismissLabel = 'Cerrar mensaje',
}: ErrorAlertProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): ErrorAlert');
}

export default ErrorAlert;

// === ARCHIVO: client/src/shared/ui/LoadingButton.tsx ===
import {
  type ButtonHTMLAttributes,
  type CSSProperties,
  type MouseEventHandler,
  type ReactNode,
} from 'react';

export interface LoadingButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled' | 'onClick' | 'type'> {
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  loadingLabel?: string;
  pendingAnnouncement?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children?: ReactNode;
}

const spinnerKeyframes = `
@keyframes pragma-loading-button-rotation {
  to { transform: rotate(360deg); }
}
`;

const visuallyHiddenStyle: CSSProperties = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

export function LoadingButton({
  type = 'button',
  disabled = false,
  loading = false,
  isLoading = false,
  loadingText,
  loadingLabel,
  pendingAnnouncement,
  onClick,
  children,
  className,
  style,
  ...buttonAttributes
}: LoadingButtonProps) {
  const isPending = loading || isLoading;
  const isDisabled = disabled || isPending;
  const visiblePendingText = loadingText ?? loadingLabel ?? 'Procesando…';
  const accessiblePendingText =
    pendingAnnouncement ?? `${visiblePendingText} La operación está en curso.`;

  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (isDisabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClick?.(event);
  };

  const buttonStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    minHeight: '2.5rem',
    padding: '0.625rem 1rem',
    border: '1px solid transparent',
    borderRadius: '0.375rem',
    font: 'inherit',
    fontWeight: 600,
    lineHeight: 1.25,
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    opacity: isDisabled ? 0.7 : 1,
    ...style,
  };

  return (
    <>
      {isPending ? <style>{spinnerKeyframes}</style> : null}
      <button
        {...buttonAttributes}
        type={type}
        className={className}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={isPending || undefined}
        data-pending={isPending ? 'true' : undefined}
        onClick={handleClick}
        style={buttonStyle}
      >
        {isPending ? (
          <span
            aria-hidden="true"
            style={{
              width: '1em',
              height: '1em',
              flex: '0 0 auto',
              boxSizing: 'border-box',
              border: '2px solid currentColor',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'pragma-loading-button-rotation 0.75s linear infinite',
            }}
          />
        ) : null}
        <span>{isPending ? visiblePendingText : children}</span>
        <span aria-live="polite" aria-atomic="true" style={visuallyHiddenStyle}>
          {isPending ? accessiblePendingText : ''}
        </span>
      </button>
    </>
  );
}

export default LoadingButton;

// === ARCHIVO: client/src/features/orders/components/OrderFormFields.tsx ===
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

// === ARCHIVO: client/src/features/orders/components/OrderStatusBadge.tsx ===
import type { KnownOrderStatus } from '../model/order';

export type OrderStatusTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface OrderStatusBadgeProps {
  status: string;
  className?: string;
  announce?: boolean;
  showCode?: boolean;
}

export interface OrderStatusPresentation {
  code: string;
  label: string;
  tone: OrderStatusTone;
}

const STATUS_PRESENTATION: Record<string, Omit<OrderStatusPresentation, 'code'>> = {
  DRAFT: { label: 'Borrador', tone: 'neutral' },
  PENDING: { label: 'Pendiente', tone: 'warning' },
  CREATED: { label: 'Creada', tone: 'info' },
  CONFIRMED: { label: 'Confirmada', tone: 'info' },
  PROCESSING: { label: 'En proceso', tone: 'info' },
  IN_PROGRESS: { label: 'En preparación', tone: 'info' },
  PAID: { label: 'Pagada', tone: 'success' },
  SHIPPED: { label: 'Enviada', tone: 'info' },
  DELIVERED: { label: 'Entregada', tone: 'success' },
  COMPLETED: { label: 'Completada', tone: 'success' },
  CANCELLED: { label: 'Cancelada', tone: 'danger' },
  CANCELED: { label: 'Cancelada', tone: 'danger' },
  FAILED: { label: 'Fallida', tone: 'danger' },
  REFUNDED: { label: 'Reembolsada', tone: 'neutral' },
  DELETED: { label: 'Eliminada', tone: 'danger' },
};

export function normalizeOrderStatus(status: string): string {
  const raw = typeof status === 'string' ? status : String(status ?? '');
  return raw.trim().replace(/[\s-]+/g, '_').toUpperCase();
}

function humanizeUnknownStatus(code: string): string {
  if (code.length === 0) {
    return 'Sin estado';
  }
  const words = code.toLowerCase().replace(/_/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function getOrderStatusPresentation(status: string): OrderStatusPresentation {
  const code = normalizeOrderStatus(status);
  const known = STATUS_PRESENTATION[code];
  if (known) {
    return { code, label: known.label, tone: known.tone };
  }
  return { code: code || 'UNKNOWN', label: humanizeUnknownStatus(code), tone: 'neutral' };
}

export function OrderStatusBadge({
  status,
  className,
  announce = false,
  showCode = false,
}: OrderStatusBadgeProps) {
  const presentation = getOrderStatusPresentation(status);
  const classes = [
    'order-status-badge',
    `order-status-badge--${presentation.tone}`,
    className?.trim(),
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      className={classes}
      data-status={presentation.code}
      data-tone={presentation.tone}
      role={announce ? 'status' : undefined}
      aria-live={announce ? 'polite' : undefined}
      aria-label={`Estado de la orden: ${presentation.label}`}
      title={`Estado: ${presentation.label}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        maxWidth: '100%',
        padding: '0.2rem 0.55rem',
        borderRadius: '999px',
        border: '1px solid currentColor',
        fontSize: '0.8125rem',
        fontWeight: 600,
        lineHeight: 1.4,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: '0.5rem',
          height: '0.5rem',
          borderRadius: '50%',
          backgroundColor: 'currentColor',
          flex: '0 0 auto',
        }}
      />
      <span>{presentation.label}</span>
      {showCode && presentation.code !== 'UNKNOWN' ? (
        <span aria-hidden="true" style={{ opacity: 0.75, fontWeight: 500 }}>
          ({presentation.code})
        </span>
      ) : null}
    </span>
  );
}

export default OrderStatusBadge;

// === ARCHIVO: client/src/features/orders/components/OrderItemsEditor.tsx ===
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

// === ARCHIVO: client/src/features/orders/components/OrderList.tsx ===
import { useMemo } from 'react';
import type { Order } from '../model/order';
import type { OrdersApi } from '../api/orders-api.port';
import OrderStatusBadge from './OrderStatusBadge';
import { DeleteOrderButton } from './DeleteOrderButton';

export interface OrderListProps {
  orders: Order[];
  selectedOrderId?: string | null;
  statusFilter?: string | null;
  isLoading?: boolean;
  errorMessage?: string | null;
  emptyMessage?: string;
  title?: string;
  api?: OrdersApi;
  ordersApi?: OrdersApi;
  onSelectOrder?: (order: Order) => void;
  onEditOrder?: (order: Order) => void;
  onDeleted?: (orderId: string) => void;
  onOrderDeleted?: (orderId: string) => void;
  locale?: string;
  currency?: string;
}

export function summarizeOrderItems(items: Order['items']): string {
  if (items.length === 0) {
    return 'Sin items';
  }
  const units = items.reduce(
    (total, item) => total + (Number.isFinite(item.quantity)? item.quantity : 0),
    0,
  );
  return `${items.length} ${items.length === 1? 'línea' : 'líneas'} · ${units} ${
    units === 1? 'unidad' : 'unidades'
  }`;
}

export function OrderList({
  orders,
  selectedOrderId = null,
  statusFilter = null,
  isLoading = false,
  errorMessage = null,
  emptyMessage = 'No hay órdenes registradas. Crea la primera orden para comenzar.',
  title = 'Órdenes',
  api,
  ordersApi,
  onSelectOrder,
  onEditOrder,
  onDeleted,
  onOrderDeleted,
  locale = 'es-CO',
  currency = 'COP',
}: OrderListProps) {
  const visibleOrders = useMemo(() => {
    return orders.filter((order) => {
      if (confirmedDeletedIds.has(order.id)) {
        return false;
      }
      if (statusFilter!= null && String(order.status)!== String(statusFilter)) {
        return false;
      }
      return true;
    });
  }, [orders, confirmedDeletedIds, statusFilter]);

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

  function formatDate(value: string): string {
    if (!value) {
      return 'Sin fecha';
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }
    return new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  }

  function handleEdit(order: Order): void {
    if (onEditOrder) {
      onEditOrder(order);
      return;
    }
    onSelectOrder?.(order);
  }

  function handleDeleted(orderId: string): void {
    setConfirmedDeletedIds((current) => {
      const next = new Set(current);
      next.add(orderId);
      return next;
    });
    onDeleted?.(orderId);
    onOrderDeleted?.(orderId);
  }

  const hasActiveFilter = statusFilter!= null;
  const canEdit = Boolean(onEditOrder || onSelectOrder);

  return (
    <section
      className="order-list"
      aria-labelledby="order-list-title"
      aria-busy={isLoading || undefined}
    >
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          alignItems: 'baseline',
          justifyContent: 'space-between',
        }}
      >
        <h2 id="order-list-title" style={{ margin: 0 }}>
          {title}
        </h2>
        <span aria-live="polite">
          {isLoading
           ? 'Actualizando órdenes…'
            : `${visibleOrders.length} ${visibleOrders.length === 1? 'orden' : 'órdenes'}`}
        </span>
      </header>

      {errorMessage? (
        <p role="alert" className="order-list__error" style={{ color: '#9c1c1c' }}>
          {errorMessage}
        </p>
      ) : null}

      {visibleOrders.length === 0? (
        <div
          className="order-list__empty"
          style={{
            marginTop: '0.75rem',
            padding: '1rem',
            border: '1px dashed #aab4c0',
            borderRadius: '0.5rem',
          }}
        >
          <p style={{ margin: 0 }}>
            {hasActiveFilter
             ? 'No hay órdenes que coincidan con el estado seleccionado.'
              : emptyMessage}
          </p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto', marginTop: '0.75rem' }}>
          <table className="order-list__table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <caption style={{ textAlign: 'start', marginBottom: '0.5rem' }}>
              Selecciona una orden para revisarla o editarla. El borrado requiere confirmación.
            </caption>
            <thead>
              <tr>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Orden</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Cliente</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Descripción</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Estado</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Items</th>
                <th scope="col" style={{ textAlign: 'end', padding: '0.5rem' }}>Total</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Actualizada</th>
                <th scope="col" style={{ textAlign: 'start', padding: '0.5rem' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map((order) => {
                const isSelected = order.id === selectedOrderId;
                return (
                  <tr
                    key={order.id}
                    className={isSelected? 'order-list__row order-list__row--selected' : 'order-list__row'}
                    aria-current={isSelected? 'true' : undefined}
                    style={{
                      borderTop: '1px solid #e2e6eb',
                      backgroundColor: isSelected? '#eef5ff' : undefined,
                    }}
                  >
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      <code title={order.id}>{order.id.slice(0, 8)}</code>
                      {isSelected? <span> · Editando</span> : null}
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>{order.customerId}</td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      {order.description || 'Sin descripción'}
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      {summarizeOrderItems(order.items)}
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top', textAlign: 'end' }}>
                      {formatCurrency(order.total)}
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      <time dateTime={order.updatedAt}>{formatDate(order.updatedAt)}</time>
                    </td>
                    <td style={{ padding: '0.5rem', verticalAlign: 'top' }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.5rem',
                          alignItems: 'center',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => handleEdit(order)}
                          disabled={!canEdit}
                          aria-label={`Editar orden ${order.id}`}
                        >
                          {isSelected? 'Continuar edición' : 'Editar'}
                        </button>
                        <DeleteOrderButton
                          orderId={order.id}
                          onDeleted={handleDeleted}
                          api={api}
                          ordersApi={ordersApi}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default OrderList;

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

// === ARCHIVO: infra/variables.tf ===
# Entradas compartidas por la composicion raiz de la infraestructura de ordenes.
variable "project_name" {
  description = "Nombre corto del proyecto; se usa para construir nombres y etiquetas comunes."
  type        = string
  default     = "orders"

  validation {
    condition     = length(trimspace(var.project_name)) > 0
    error_message = "project_name no puede estar vacio."
  }
}

variable "environment" {
  description = "Ambiente de despliegue, por ejemplo dev, staging o prod."
  type        = string
  default     = "dev"

  validation {
    condition     = length(trimspace(var.environment)) > 0
    error_message = "environment no puede estar vacio."
  }
}

variable "aws_region" {
  description = "Region AWS de referencia para los recursos y sus etiquetas."
  type        = string
  default     = "us-east-1"
}

variable "orders_table_name" {
  description = "Nombre logico de la tabla de ordenes; si es nulo, el modulo construye uno con proyecto y ambiente."
  type        = string
  default     = null
}

variable "table_name" {
  description = "Nombre fisico exacto de la tabla; tiene prioridad sobre orders_table_name cuando se informa."
  type        = string
  default     = null
}

variable "dynamodb_table_name" {
  description = "Nombre alternativo de la tabla para composiciones que usan la convencion DynamoDB."
  type        = string
  default     = null
}

variable "orders_gsi_name" {
  description = "Nombre del indice que permite consultar ordenes por tipo de entidad y fecha de creacion."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "gsi_name" {
  description = "Nombre alternativo del indice global secundario."
  type        = string
  default     = null
}

variable "orders_api_role_name" {
  description = "Nombre del rol de ejecucion de la API de ordenes; si es nulo se genera uno por ambiente."
  type        = string
  default     = null
}

variable "iam_role_name" {
  description = "Nombre alternativo del rol IAM de la API."
  type        = string
  default     = null
}

variable "role_name" {
  description = "Nombre corto del rol IAM, util para composiciones de un solo componente."
  type        = string
  default     = null
}

variable "orders_api_policy_name" {
  description = "Nombre de la politica administrada que concede acceso minimo a DynamoDB."
  type        = string
  default     = null
}

variable "iam_policy_name" {
  description = "Nombre alternativo de la politica IAM."
  type        = string
  default     = null
}

variable "policy_name" {
  description = "Nombre corto de la politica IAM."
  type        = string
  default     = null
}

variable "trusted_service_principals" {
  description = "Servicios AWS autorizados para asumir el rol de la API; para ECS se debe usar ecs-tasks.amazonaws.com."
  type        = list(string)
  default     = ["lambda.amazonaws.com"]
}

variable "billing_mode" {
  description = "Modo de facturacion de DynamoDB; el reto usa capacidad bajo demanda para evitar aprovisionamiento manual."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = var.billing_mode == "PAY_PER_REQUEST"
    error_message = "Este componente utiliza exclusivamente PAY_PER_REQUEST."
  }
}

variable "point_in_time_recovery_enabled" {
  description = "Habilita la recuperacion a un punto en el tiempo de la tabla de ordenes."
  type        = bool
  default     = true
}

variable "server_side_encryption_enabled" {
  description = "Habilita el cifrado del lado del servidor para los datos almacenados."
  type        = bool
  default     = true
}

variable "deletion_protection_enabled" {
  description = "Protege la tabla contra eliminaciones accidentales; puede desactivarse en ambientes efimeros."
  type        = bool
  default     = false
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con las etiquetas obligatorias de gobierno."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/dynamodb-orders/main.tf ===
locals {
  table_name = coalesce(
    var.table_name,
    var.orders_table_name,
    var.dynamodb_table_name,
    "${var.project_name}-orders-${var.environment}"
  )

  partition_key = coalesce(var.hash_key, var.partition_key_name)
  index_name    = coalesce(var.orders_gsi_name, var.gsi_name)
  index_hash_key = coalesce(
    var.gsi_hash_key,
    var.entity_type_attribute_name
  )
  index_range_key = coalesce(
    var.gsi_range_key,
    var.created_at_attribute_name
  )

  point_in_time_recovery_enabled = (
    var.enable_point_in_time_recovery == null
    ? var.point_in_time_recovery_enabled
    : var.enable_point_in_time_recovery
  )
  server_side_encryption_enabled = (
    var.enable_server_side_encryption == null
    ? var.server_side_encryption_enabled
    : var.enable_server_side_encryption
  )
  deletion_protection_enabled = (
    var.enable_deletion_protection == null
    ? var.deletion_protection_enabled
    : var.enable_deletion_protection
  )

  common_tags = merge(
    var.tags,
    {
      Name        = local.table_name
      Environment = var.environment
      Component   = "orders-dynamodb"
      ManagedBy   = "terraform"
    }
  )
}

# La clave id identifica cada orden. El GSI evita un Scan al listar por tipo y fecha.
resource "aws_dynamodb_table" "orders" {
  name         = local.table_name
  billing_mode = var.billing_mode
  hash_key     = local.partition_key
  table_class  = var.table_class

  attribute {
    name = local.partition_key
    type = "S"
  }

  attribute {
    name = local.index_hash_key
    type = "S"
  }

  attribute {
    name = local.index_range_key
    type = "S"
  }

  global_secondary_index {
    name            = local.index_name
    hash_key        = local.index_hash_key
    range_key       = local.index_range_key
    projection_type = var.gsi_projection_type
  }

  point_in_time_recovery {
    enabled = local.point_in_time_recovery_enabled
  }

  server_side_encryption {
    enabled = local.server_side_encryption_enabled
  }

  deletion_protection_enabled = local.deletion_protection_enabled

  tags = local.common_tags
}

// === ARCHIVO: infra/modules/dynamodb-orders/variables.tf ===
variable "project_name" {
  description = "Nombre del proyecto usado para construir un nombre de tabla cuando no se indica uno explicito."
  type        = string
  default     = "orders"
}

variable "environment" {
  description = "Ambiente incluido en el nombre generado y en las etiquetas del recurso."
  type        = string
  default     = "dev"
}

variable "table_name" {
  description = "Nombre fisico exacto de la tabla de ordenes."
  type        = string
  default     = null
}

variable "orders_table_name" {
  description = "Nombre alternativo de la tabla para la composicion del dominio de ordenes."
  type        = string
  default     = null
}

variable "dynamodb_table_name" {
  description = "Nombre alternativo de la tabla para composiciones orientadas a DynamoDB."
  type        = string
  default     = null
}

variable "billing_mode" {
  description = "Modo de facturacion; se restringe a PAY_PER_REQUEST para alinear costos con la demanda."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = var.billing_mode == "PAY_PER_REQUEST"
    error_message = "La tabla de ordenes debe usar PAY_PER_REQUEST."
  }
}

variable "partition_key_name" {
  description = "Nombre del atributo que actua como clave de particion de cada orden."
  type        = string
  default     = "id"
}

variable "hash_key" {
  description = "Alias opcional de partition_key_name."
  type        = string
  default     = null
}

variable "gsi_name" {
  description = "Nombre del indice global secundario para consultas por entidad y fecha."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "orders_gsi_name" {
  description = "Alias opcional del nombre del indice global secundario."
  type        = string
  default     = null
}

variable "entity_type_attribute_name" {
  description = "Atributo de tipo string usado como clave de particion del indice."
  type        = string
  default     = "entityType"
}

variable "created_at_attribute_name" {
  description = "Atributo de fecha en formato ordenable usado como clave de ordenamiento del indice."
  type        = string
  default     = "createdAt"
}

variable "gsi_hash_key" {
  description = "Alias opcional del atributo de particion del indice."
  type        = string
  default     = null
}

variable "gsi_range_key" {
  description = "Alias opcional del atributo de ordenamiento del indice."
  type        = string
  default     = null
}

variable "gsi_projection_type" {
  description = "Proyeccion del indice; ALL permite devolver la orden completa sin lecturas adicionales."
  type        = string
  default     = "ALL"

  validation {
    condition     = contains(["ALL", "KEYS_ONLY", "INCLUDE"], var.gsi_projection_type)
    error_message = "gsi_projection_type debe ser ALL, KEYS_ONLY o INCLUDE."
  }
}

variable "point_in_time_recovery_enabled" {
  description = "Controla la recuperacion continua ante escrituras o eliminaciones accidentales."
  type        = bool
  default     = true
}

variable "enable_point_in_time_recovery" {
  description = "Alias opcional para point_in_time_recovery_enabled."
  type        = bool
  default     = null
}

variable "server_side_encryption_enabled" {
  description = "Controla el cifrado en reposo administrado por DynamoDB."
  type        = bool
  default     = true
}

variable "enable_server_side_encryption" {
  description = "Alias opcional para server_side_encryption_enabled."
  type        = bool
  default     = null
}

variable "deletion_protection_enabled" {
  description = "Impide eliminar la tabla mientras la proteccion este activa."
  type        = bool
  default     = false
}

variable "enable_deletion_protection" {
  description = "Alias opcional para deletion_protection_enabled."
  type        = bool
  default     = null
}

variable "table_class" {
  description = "Clase de almacenamiento de la tabla; STANDARD es adecuada para acceso transaccional frecuente."
  type        = string
  default     = "STANDARD"

  validation {
    condition     = contains(["STANDARD", "STANDARD_INFREQUENT_ACCESS"], var.table_class)
    error_message = "table_class debe ser STANDARD o STANDARD_INFREQUENT_ACCESS."
  }
}

variable "tags" {
  description = "Etiquetas adicionales aplicadas a la tabla."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/dynamodb-orders/outputs.tf ===
output "table_name" {
  description = "Nombre fisico de la tabla de ordenes creada por el modulo."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla; se entrega al modulo IAM para limitar el ambito de la politica."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador de la tabla asignado por DynamoDB."
  value       = aws_dynamodb_table.orders.id
}

output "gsi_name" {
  description = "Nombre del indice usado por las consultas de listado."
  value       = local.index_name
}

output "gsi_arn" {
  description = "ARN especifico del indice, sin comodines para otros indices de la cuenta."
  value       = "${aws_dynamodb_table.orders.arn}/index/${local.index_name}"
}

output "dynamodb_table_name" {
  description = "Alias del nombre de tabla para composiciones que consumen salidas con prefijo DynamoDB."
  value       = aws_dynamodb_table.orders.name
}

output "dynamodb_table_arn" {
  description = "Alias del ARN de tabla para cablear la politica IAM por valores."
  value       = aws_dynamodb_table.orders.arn
}

output "orders_table_name" {
  description = "Alias semantico del nombre de la tabla del dominio de ordenes."
  value       = aws_dynamodb_table.orders.name
}

output "orders_table_arn" {
  description = "Alias semantico del ARN de la tabla del dominio de ordenes."
  value       = aws_dynamodb_table.orders.arn
}

// === ARCHIVO: infra/modules/orders-api-iam/main.tf ===
locals {
  table_arn = try(
    coalesce(
      var.dynamodb_table_arn,
      var.table_arn,
      var.orders_table_arn
    ),
    ""
  )

  index_name = coalesce(var.orders_gsi_name, var.gsi_name)
  index_arn  = "${local.table_arn}/index/${local.index_name}"

  role_name = coalesce(
    var.role_name,
    "${var.project_name}-orders-api-${var.environment}"
  )
  policy_name = coalesce(
    var.policy_name,
    "${var.project_name}-orders-dynamodb-${var.environment}"
  )

  trusted_service_principals = (
    var.service_principals == null
    ? var.trusted_service_principals
    : var.service_principals
  )

  common_tags = merge(
    var.tags,
    {
      Name        = local.role_name
      Environment = var.environment
      Component   = "orders-api-iam"
      ManagedBy   = "terraform"
    }
  )
}

data "aws_iam_policy_document" "orders_api_assume_role" {
  statement {
    sid     = "OrdersApiAssumeRole"
    effect  = "Allow"
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = local.trusted_service_principals
    }
  }
}

# La politica separa operaciones de items y consultas del indice: no incluye Scan
# ni acciones administrativas, y limita los recursos a la tabla y su indice.
data "aws_iam_policy_document" "orders_dynamodb_access" {
  statement {
    sid    = "OrdersTableItemAccess"
    effect = "Allow"
    actions = [
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:UpdateItem",
      "dynamodb:DeleteItem",
      "dynamodb:Query"
    ]
    resources = [local.table_arn]
  }

  statement {
    sid    = "OrdersStatusIndexQuery"
    effect = "Allow"
    actions = [
      "dynamodb:Query"
    ]
    resources = [local.index_arn]
  }
}

resource "aws_iam_role" "orders_api" {
  name                 = local.role_name
  path                 = var.path
  description          = "Rol de ejecucion con acceso minimo a la tabla DynamoDB de ordenes."
  assume_role_policy   = data.aws_iam_policy_document.orders_api_assume_role.json
  permissions_boundary = var.permissions_boundary_arn

  tags = local.common_tags
}

resource "aws_iam_policy" "orders_dynamodb" {
  name        = local.policy_name
  path        = var.path
  description = "Permite las cinco operaciones DynamoDB usadas por los adaptadores de ordenes."
  policy      = data.aws_iam_policy_document.orders_dynamodb_access.json

  tags = local.common_tags

  lifecycle {
    precondition {
      condition     = local.table_arn != ""
      error_message = "Debe suministrarse dynamodb_table_arn, table_arn u orders_table_arn."
    }
  }
}

resource "aws_iam_role_policy_attachment" "orders_dynamodb" {
  role       = aws_iam_role.orders_api.name
  policy_arn = aws_iam_policy.orders_dynamodb.arn
}

// === ARCHIVO: infra/modules/orders-api-iam/variables.tf ===
variable "project_name" {
  description = "Nombre del proyecto usado para generar nombres IAM cuando no se suministran."
  type        = string
  default     = "orders"
}

variable "environment" {
  description = "Ambiente incluido en los nombres y etiquetas de los recursos IAM."
  type        = string
  default     = "dev"
}

variable "role_name" {
  description = "Nombre exacto del rol de ejecucion de la API."
  type        = string
  default     = null
}

variable "policy_name" {
  description = "Nombre exacto de la politica administrada de acceso a DynamoDB."
  type        = string
  default     = null
}

variable "dynamodb_table_arn" {
  description = "ARN de la tabla de ordenes entregado por el modulo dynamodb-orders."
  type        = string
  default     = null
}

variable "table_arn" {
  description = "Alias del ARN de la tabla para composiciones con nombres cortos."
  type        = string
  default     = null
}

variable "orders_table_arn" {
  description = "Alias semantico del ARN de la tabla del dominio de ordenes."
  type        = string
  default     = null
}

variable "gsi_name" {
  description = "Nombre del indice sobre el que la API puede ejecutar Query."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "orders_gsi_name" {
  description = "Alias opcional del nombre del indice de ordenes."
  type        = string
  default     = null
}

variable "trusted_service_principals" {
  description = "Principales de servicio autorizados para asumir el rol; no se aceptan usuarios ni claves estaticas."
  type        = list(string)
  default     = ["lambda.amazonaws.com"]

  validation {
    condition     = length(var.trusted_service_principals) > 0
    error_message = "Debe existir al menos un principal de servicio para el rol."
  }
}

variable "service_principals" {
  description = "Alias opcional de trusted_service_principals para entornos ECS, EKS o Lambda."
  type        = list(string)
  default     = null
}

variable "path" {
  description = "Ruta IAM comun para el rol y la politica administrada."
  type        = string
  default     = "/"
}

variable "permissions_boundary_arn" {
  description = "ARN opcional de un limite de permisos exigido por la organizacion."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas adicionales para el rol y la politica."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/orders-api-iam/outputs.tf ===
output "role_id" {
  description = "Identificador del rol IAM que la API de ordenes usa como identidad de ejecucion."
  value       = aws_iam_role.orders_api.id
}

output "role_name" {
  description = "Nombre fisico del rol IAM, util para asociaciones y diagnostico operativo."
  value       = aws_iam_role.orders_api.name
}

output "role_arn" {
  description = "ARN del rol que debe configurar el entorno de ejecucion de la API."
  value       = aws_iam_role.orders_api.arn
}

output "role_unique_id" {
  description = "Identificador unico asignado por IAM para referencias estables del rol."
  value       = aws_iam_role.orders_api.unique_id
}

output "role_path" {
  description = "Ruta IAM del rol de ejecucion de la API de ordenes."
  value       = aws_iam_role.orders_api.path
}

output "policy_id" {
  description = "Identificador de la politica administrada que limita el acceso a DynamoDB."
  value       = aws_iam_policy.orders_dynamodb.id
}

output "policy_name" {
  description = "Nombre fisico de la politica administrada de acceso a la tabla de ordenes."
  value       = aws_iam_policy.orders_dynamodb.name
}

output "policy_arn" {
  description = "ARN de la politica asociada al rol para operar unicamente sobre la tabla y su indice."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "policy_path" {
  description = "Ruta IAM de la politica administrada de acceso a DynamoDB."
  value       = aws_iam_policy.orders_dynamodb.path
}

output "iam_role_arn" {
  description = "Alias del ARN del rol para composiciones raiz con nomenclatura IAM explicita."
  value       = aws_iam_role.orders_api.arn
}

output "iam_policy_arn" {
  description = "Alias del ARN de la politica para composiciones raiz con nomenclatura IAM explicita."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "orders_api_role_name" {
  description = "Alias semantico del nombre del rol de ejecucion de la API de ordenes."
  value       = aws_iam_role.orders_api.name
}

output "orders_api_role_arn" {
  description = "Alias semantico del ARN del rol para entregar la identidad al adaptador de ejecucion."
  value       = aws_iam_role.orders_api.arn
}

output "orders_api_policy_name" {
  description = "Alias semantico del nombre de la politica de persistencia de ordenes."
  value       = aws_iam_policy.orders_dynamodb.name
}

output "orders_api_policy_arn" {
  description = "Alias semantico del ARN de la politica para auditoria y salidas del entorno."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "dynamodb_policy_arn" {
  description = "ARN de la politica DynamoDB para consumidores que distinguen este permiso de otros permisos de la API."
  value       = aws_iam_policy.orders_dynamodb.arn
}

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
project_name                         = "orders"
environment                          = "dev"
aws_region                           = "us-east-1"
service_name                         = "orders-api"
orders_table_name                    = "orders-dev"
orders_gsi_name                      = "entityType-createdAt-index"
orders_api_role_name                 = "orders-dev-api-execution"
orders_api_policy_name               = "orders-dev-api-dynamodb"
trusted_service_principals           = ["lambda.amazonaws.com"]
billing_mode                         = "PAY_PER_REQUEST"
point_in_time_recovery_enabled       = true
server_side_encryption_enabled       = true
deletion_protection_enabled          = false

tags = {
  Application = "orders"
  Component   = "orders-api"
  Domain      = "order-management"
  Environment = "dev"
  ManagedBy   = "terraform"
  Owner       = "platform-engineering"
}

// === ARCHIVO: infra/terraform.tfvars.example ===
# Plantilla de configuración sin credenciales ni secretos.
# Copia este archivo a terraform.tfvars o a un archivo fuera del repositorio
# y ajusta los valores antes de ejecutar terraform plan.

aws_region  = "us-east-1"
environment = "dev"
project_name = "orders"

# La composición actual deriva los nombres de project_name y environment.
# No declara root.variable.service_name, por lo que esa asignación se omite
# para evitar advertencias por variables no utilizadas.
orders_table_name = "orders-dev"
orders_gsi_name   = "entityType-createdAt-index"

# Principal que podrá asumir el rol de ejecución de la API.
# Para ECS o EKS debe sustituirse por el principal correspondiente.
trusted_service_principals = ["lambda.amazonaws.com"]

billing_mode                  = "PAY_PER_REQUEST"
point_in_time_recovery_enabled = true
server_side_encryption_enabled = true

# En desarrollo puede desactivarse para facilitar la destrucción del entorno.
# En producción se recomienda establecerlo en true.
deletion_protection_enabled = false

tags = {
  Application = "orders"
  Environment = "dev"
  ManagedBy   = "terraform"
  CostCenter  = "development"
}

// === ARCHIVO: infra/README.md ===
Infraestructura de órdenes

Alcance

Esta configuración aprovisiona en AWS los recursos de persistencia y acceso que necesita la API de órdenes:

- Una tabla DynamoDB con id como clave de partición.
- Un índice global secundario con entityType como clave de partición y createdAt como clave de ordenamiento. El listado se resuelve con Query, sin operaciones Scan.
- Facturación bajo demanda mediante PAY_PER_REQUEST.
- Cifrado en reposo y recuperación a un punto en el tiempo habilitados por defecto.
- Protección contra eliminación configurable según el ambiente.
- Un rol IAM asumible por el servicio de ejecución y una política limitada a las operaciones de datos utilizadas por la API sobre la tabla y su índice.

No se crean usuarios IAM, claves de acceso ni secretos. La API debe obtener sus credenciales del rol asignado a Lambda, ECS, EKS o del mecanismo de identidad del entorno donde se ejecute.

Estructura

  infra/
    main.tf                         Composición de los módulos
    variables.tf                    Contrato de configuración de la raíz
    outputs.tf                      Valores publicados para la aplicación
    versions.tf                     Versiones de Terraform y del proveedor
    providers.tf                    Configuración del proveedor AWS
    terraform.tfvars.example        Plantilla sin secretos
    environments/
      dev/
        terraform.tfvars            Valores del ambiente de desarrollo
    modules/
      dynamodb-orders/              Tabla, índice, cifrado y recuperación
      orders-api-iam/               Rol, política y asociación de permisos

Los módulos se comunican mediante valores: la raíz entrega a IAM el ARN de la tabla producido por el módulo DynamoDB. No se reconstruyen ARN ni se duplican nombres dentro de las políticas.

Requisitos

- Terraform 1.9 o superior dentro de la línea 1.x.
- AWS provider 5.100.0, fijado por la configuración del proyecto.
- Credenciales AWS disponibles mediante variables de entorno, perfil local o identidad de la carga de trabajo.
- Permisos para crear y consultar los recursos DynamoDB e IAM declarados.
- Un estado de Terraform protegido. Aunque esta configuración no recibe secretos, el archivo de estado puede contener metadatos sensibles y no debe publicarse.

Uso

Desde el directorio infra:

  terraform init
  terraform fmt -check -recursive
  terraform validate

Para preparar un archivo local de valores:

  cp terraform.tfvars.example terraform.tfvars

Edita terraform.tfvars con nombres que no colisionen con otros ambientes. Después revisa el plan antes de aplicar cambios:

  terraform plan

También puede utilizarse directamente el archivo del ambiente incluido:

  terraform plan -var-file=environments/dev/terraform.tfvars

Solo después de revisar los recursos que serán creados, modificados o destruidos:

  terraform apply -var-file=environments/dev/terraform.tfvars

En producción se recomienda deletion_protection_enabled = true y un estado remoto con bloqueo y control de acceso. La destrucción de un ambiente se realiza con terraform destroy únicamente después de verificar que la tabla puede eliminarse y que existe una copia de recuperación cuando sea necesaria.

DynamoDB Local y AWS

Esta configuración crea recursos en el servicio AWS. No inicia DynamoDB Local ni sustituye su endpoint por uno local.

Para desarrollo sin costo de AWS, la aplicación puede apuntar a DynamoDB Local mediante la configuración de endpoint de su adaptador. Ese entorno es independiente de Terraform: la tabla y el índice deben crearse localmente con un mecanismo de desarrollo, y los permisos IAM de AWS no se aplican dentro del emulador. El mismo código de acceso a datos debe poder cambiar entre ambos destinos sin modificar la lógica de las órdenes.

Decisión de consistencia

Las lecturas por identificador que deban observar inmediatamente una escritura reciente pueden usar ConsistentRead = true. Esta opción ofrece mayor frescura, pero consume el doble de capacidad de lectura que una lectura eventualmente consistente y debe reservarse para los casos que realmente la necesitan.

El listado mediante el índice global secundario utiliza consistencia eventual: DynamoDB no admite lecturas fuertemente consistentes sobre un GSI. Esta limitación reduce la complejidad de la solución y mantiene el costo de las consultas de listado bajo control, a cambio de que una orden recién modificada pueda tardar un instante en reflejarse. Para una experiencia de lectura de la propia escritura, la interfaz puede conservar temporalmente la respuesta de la mutación y consultar después el detalle por id cuando necesite una vista fresca.

Resultados

Al finalizar, terraform output muestra los valores publicados por la composición raíz. Entre ellos se encuentran la identidad de la tabla, su nombre y ARN, el nombre del índice y los datos del rol que debe utilizar la API, de acuerdo con las declaraciones de outputs.tf.

Para inspeccionarlos:

  terraform output
  terraform output -json

Esos valores deben trasladarse a la configuración del adaptador de persistencia y al mecanismo de despliegue de la API. No se deben copiar ARN manualmente dentro del código ni incrustar credenciales en las variables de Terraform.

// === ARCHIVO: infra/main.tf ===
locals {
  resolved_orders_table_name = var.orders_table_name != null ? var.orders_table_name : (
    var.table_name != null ? var.table_name : var.dynamodb_table_name
  )

  resolved_gsi_name = var.gsi_name != null ? var.gsi_name : var.orders_gsi_name

  resolved_role_name = var.orders_api_role_name != null ? var.orders_api_role_name : (
    var.iam_role_name != null ? var.iam_role_name : var.role_name
  )

  resolved_policy_name = var.orders_api_policy_name != null ? var.orders_api_policy_name : (
    var.iam_policy_name != null ? var.iam_policy_name : var.policy_name
  )

  common_tags = merge(
    {
      Project     = var.project_name
      Environment = var.environment
      Component   = "orders-api"
      ManagedBy   = "Terraform"
    },
    var.tags
  )
}

provider "aws" {
  alias  = "orders_api"
  region = var.aws_region

  default_tags {
    tags = local.common_tags
  }
}

module "dynamodb_orders" {
  source = "./modules/dynamodb-orders"

  providers = {
    aws = aws.orders_api
  }

  project_name                  = var.project_name
  environment                   = var.environment
  table_name                    = local.resolved_orders_table_name
  gsi_name                      = local.resolved_gsi_name
  billing_mode                  = var.billing_mode
  point_in_time_recovery_enabled = var.point_in_time_recovery_enabled
  server_side_encryption_enabled = var.server_side_encryption_enabled
  deletion_protection_enabled    = var.deletion_protection_enabled
  tags                          = local.common_tags
}

module "orders_api_iam" {
  source = "./modules/orders-api-iam"

  providers = {
    aws = aws.orders_api
  }

  project_name              = var.project_name
  environment               = var.environment
  role_name                 = local.resolved_role_name
  policy_name               = local.resolved_policy_name
  dynamodb_table_arn        = module.dynamodb_orders.orders_table_arn
  gsi_name                  = module.dynamodb_orders.gsi_name
  trusted_service_principals = var.trusted_service_principals
  tags                      = local.common_tags
}

// === ARCHIVO: infra/outputs.tf ===
output "orders_table_name" {
  description = "Nombre fisico de la tabla DynamoDB donde se persisten las ordenes."
  value       = module.dynamodb_orders.orders_table_name
}

output "orders_table_arn" {
  description = "ARN de la tabla de ordenes entregado a la configuracion de permisos de la API."
  value       = module.dynamodb_orders.orders_table_arn
}

output "orders_table_gsi_name" {
  description = "Nombre del indice global secundario usado para listar ordenes sin ejecutar Scan."
  value       = module.dynamodb_orders.gsi_name
}

output "orders_api_role_name" {
  description = "Nombre del rol IAM que asume el entorno de ejecucion de la API de ordenes."
  value       = module.orders_api_iam.role_name
}

output "orders_api_role_arn" {
  description = "ARN del rol IAM de ejecucion que debe asignarse a la API o funcion que atiende las ordenes."
  value       = module.orders_api_iam.role_arn
}

output "orders_api_policy_name" {
  description = "Nombre de la politica administrada que limita el acceso de la API a DynamoDB."
  value       = module.orders_api_iam.policy_name
}

output "orders_api_policy_arn" {
  description = "ARN de la politica IAM asociada al rol de ejecucion de la API de ordenes."
  value       = module.orders_api_iam.policy_arn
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

Tablas de DynamoDB: `OrdersTable` (pk `id`).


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

create_table "OrdersTable" "id"

```
