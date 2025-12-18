Módulo Completo: Schema Design & Migrations en Prisma
=====================================================

Este módulo cubre **TODO lo relacionado con el diseño del schema de base de datos** y la gestión de migraciones con Prisma. Es la base fundamental antes de hacer consultas.

* * *

# 1 TIPOS BASICOS EN PRISMA

```typescript
// ==========================================
// TIPOS DE DATOS EN PRISMA
// ==========================================

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"  // o "postgresql", "mysql", "sqlserver", etc.
  url      = env("DATABASE_URL")
}

// ==========================================
// 1. TIPOS BÁSICOS
// ==========================================

model DataTypesExample {
  // NÚMEROS ENTEROS
  id          Int      @id @default(autoincrement())
  smallNumber Int      // SQLite: INTEGER, PostgreSQL: INTEGER, MySQL: INT
  bigNumber   BigInt   // SQLite: INTEGER, PostgreSQL: BIGINT, MySQL: BIGINT

  // NÚMEROS DECIMALES
  price       Float    // SQLite: REAL, PostgreSQL: DOUBLE PRECISION, MySQL: DOUBLE
  salary      Decimal  // SQLite: DECIMAL, PostgreSQL: DECIMAL(65,30), MySQL: DECIMAL(65,30)

  // TEXTO
  name        String   // SQLite: TEXT, PostgreSQL: TEXT, MySQL: VARCHAR(191)
  description String?  // ? = nullable (opcional)

  // BOOLEANOS
  isActive    Boolean  @default(true)  // SQLite: INTEGER (0/1), PostgreSQL: BOOLEAN

  // FECHAS Y TIEMPO
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt      // Se actualiza automáticamente
  birthDate   DateTime @db.Date        // Solo fecha (sin hora)
  startTime   DateTime @db.Time        // Solo hora (sin fecha) - PostgreSQL/MySQL

  // BINARIOS
  avatar      Bytes?   // Para almacenar imágenes, archivos, etc.

  // JSON
  metadata    Json?    // Campos flexibles, objetos complejos
  settings    Json     @default("{}")
}

// ==========================================
// 2. TIPOS CON ATRIBUTOS DE BASE DE DATOS
// ==========================================

model TypesWithDbAttributes {
  id Int @id @default(autoincrement())

  // Especificar tipo exacto de la base de datos

  // STRINGS CON LÍMITES
  email       String @db.VarChar(255)   // VARCHAR con longitud máxima
  code        String @db.Char(10)       // CHAR de longitud fija
  description String @db.Text           // TEXT (sin límite)

  // NÚMEROS CON PRECISIÓN
  price       Decimal @db.Decimal(10, 2)  // 10 dígitos, 2 decimales (ej: 12345678.90)
  quantity    Int     @db.SmallInt        // Entero pequeño (-32768 a 32767)
  views       BigInt  @db.BigInt          // Entero grande

  // TIMESTAMPS CON PRECISIÓN
  createdAt   DateTime @db.Timestamp(3)   // Con milisegundos
  processedAt DateTime @db.Timestamptz    // Con zona horaria (PostgreSQL)

  // PostgreSQL específicos
  // tags     String[] // Array de strings (solo PostgreSQL)
  // coords   Unsupported("point") // Tipos custom de PG
}

// ==========================================
// 3. CLAVES PRIMARIAS (PRIMARY KEYS)
// ==========================================

model PrimaryKeyExamples {
  // 3.1 Auto-incremento (más común)
  id Int @id @default(autoincrement())
}

model UuidPrimaryKey {
  // 3.2 UUID como primary key
  id String @id @default(uuid())
  // Genera: "550e8400-e29b-41d4-a716-446655440000"
}

model CuidPrimaryKey {
  // 3.3 CUID como primary key (más corto que UUID)
  id String @id @default(cuid())
  // Genera: "ckl1q2w3x0000qzrmn8j7k2l3"
}

model CustomPrimaryKey {
  // 3.4 Primary key sin default (debes proporcionarlo)
  code String @id
  name String
}

model CompositePrimaryKey {
  // 3.5 Primary key compuesta (múltiples campos)
  userId     Int
  productId  Int
  quantity   Int

  @@id([userId, productId])  // Combinación única
}

// ==========================================
// 4. VALORES POR DEFECTO
// ==========================================

model DefaultValues {
  id          Int      @id @default(autoincrement())

  // Valores literales
  status      String   @default("pending")
  priority    Int      @default(1)
  isActive    Boolean  @default(true)
  balance     Decimal  @default(0)

  // Funciones de Prisma
  createdAt   DateTime @default(now())      // Fecha/hora actual
  uuid        String   @default(uuid())     // UUID generado
  cuid        String   @default(cuid())     // CUID generado

  // Funciones de base de datos (SQL nativo)
  randomNum   Int      @default(dbgenerated("RANDOM()"))
  upperEmail  String   @default(dbgenerated("UPPER('default@email.com')"))

  // JSON por defecto
  settings    Json     @default("{\"theme\":\"dark\"}")
}

// ==========================================
// 5. CAMPOS ESPECIALES
// ==========================================

model SpecialFields {
  id        Int      @id @default(autoincrement())

  // Auto-actualización
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt  // Se actualiza en cada UPDATE automáticamente

  // Nullable vs Required
  requiredField String   // NOT NULL
  optionalField String?  // NULL permitido

  // Arrays (solo PostgreSQL)
  // tags String[]

  // Enum (veremos más adelante)
  role Role @default(USER)
}

enum Role {
  USER
  ADMIN
  MODERATOR
}

// ==========================================
// 6. TIPOS JSON
// ==========================================

model JsonExample {
  id Int @id @default(autoincrement())

  // JSON almacena cualquier estructura
  config   Json  // Puede ser: objeto, array, string, number, boolean, null
  metadata Json?

  // Ejemplos de valores JSON válidos:
  // { "theme": "dark", "notifications": true }
  // ["tag1", "tag2", "tag3"]
  // { "address": { "city": "Lima", "country": "Peru" } }
}

// Uso en TypeScript:
// const user = await prisma.user.create({
//   data: {
//     config: {
//       theme: "dark",
//       notifications: true,
//       preferences: {
//         language: "es"
//       }
//     }
//   }
// });

// ==========================================
// 7. BYTES (BINARIOS)
// ==========================================

model BinaryData {
  id       Int    @id @default(autoincrement())
  avatar   Bytes? // Almacenar imágenes pequeñas
  document Bytes? // PDFs, archivos

  // Mejor práctica: Para archivos grandes, almacenar URL o path
  avatarUrl String? // "https://cdn.example.com/avatar.jpg"
}

// ==========================================
// COMPARACIÓN DE TIPOS SEGÚN BASE DE DATOS
// ==========================================

// Prisma Type  | SQLite    | PostgreSQL      | MySQL
// -------------|-----------|-----------------|------------------
// String       | TEXT      | TEXT            | VARCHAR(191)
// Boolean      | INTEGER   | BOOLEAN         | TINYINT(1)
// Int          | INTEGER   | INTEGER         | INT
// BigInt       | INTEGER   | BIGINT          | BIGINT
// Float        | REAL      | DOUBLE PRECISION| DOUBLE
// Decimal      | DECIMAL   | DECIMAL(65,30)  | DECIMAL(65,30)
// DateTime     | NUMERIC   | TIMESTAMP(3)    | DATETIME(3)
// Json         | TEXT      | JSONB           | JSON
// Bytes        | BLOB      | BYTEA           | LONGBLOB

// ==========================================
// EJEMPLO COMPLETO: MODELO DE PRODUCTO
// ==========================================

model Product {
  id          String   @id @default(cuid())

  // Información básica
  name        String   @db.VarChar(255)
  slug        String   @unique @db.VarChar(255)
  description String?  @db.Text

  // Precios y stock
  price       Decimal  @db.Decimal(10, 2)
  comparePrice Decimal? @db.Decimal(10, 2)
  cost        Decimal  @db.Decimal(10, 2)
  stock       Int      @default(0) @db.SmallInt

  // Estados
  isActive    Boolean  @default(true)
  isFeatured  Boolean  @default(false)

  // Categorización
  category    String   @db.VarChar(100)
  tags        Json     @default("[]")  // Array de strings en JSON

  // Metadata flexible
  metadata    Json?    // Atributos custom por categoría

  // Imagen
  imageUrl    String?  @db.VarChar(500)

  // Auditoría
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Índices
  @@index([category])
  @@index([isActive, isFeatured])
}

// ==========================================
// NOTAS IMPORTANTES
// ==========================================

// 1. Nullable (?):
//    - String?  = puede ser null
//    - String   = NOT NULL (requerido)

// 2. @default vs @updatedAt:
//    - @default(now()): Se asigna al crear
//    - @updatedAt: Se actualiza automáticamente en cada UPDATE

// 3. @db.X para tipos específicos:
//    - Usa cuando necesites control preciso
//    - Ejemplo: @db.VarChar(50) para limitar longitud

// 4. BigInt en TypeScript:
//    - Se mapea a bigint de JS
//    - Usar Number() o BigInt() según necesites

// 5. Decimal en TypeScript:
//    - Se mapea a Prisma.Decimal
//    - Mejor para dinero (sin errores de redondeo)
//    - Convertir: new Prisma.Decimal('19.99')

// 6. Json:
//    - Flexible pero sin type-safety
//    - Considera Zod para validar estructura
//    - No puedes hacer queries complejas dentro del JSON

// 7. Bytes:
//    - Evitar para archivos grandes
//    - Mejor: almacenar en S3/CDN y guardar URL
```

# 2 ÍNDICES, RESTRICCIONES Y RELACIONES EN PRISMA

```typescript
// ==========================================
// ÍNDICES, RESTRICCIONES Y OPTIMIZACIÓN
// ==========================================

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

// ==========================================
// 1. ÍNDICES SIMPLES
// ==========================================

model User {
  id    Int    @id @default(autoincrement())
  email String @unique  // Crea índice único automáticamente
  name  String
  age   Int
  city  String

  // Índice simple en un campo
  @@index([email])        // Para búsquedas rápidas por email
  @@index([age])          // Para filtros por edad
  @@index([city])         // Para filtros por ciudad
}

// ¿Cuándo crear índice?
// ✅ Campos usados en WHERE frecuentemente
// ✅ Campos usados en JOIN
// ✅ Campos usados en ORDER BY
// ❌ Tablas pequeñas (<1000 registros)
// ❌ Campos que cambian mucho (write-heavy)

// ==========================================
// 2. ÍNDICES COMPUESTOS
// ==========================================

model Order {
  id         Int      @id @default(autoincrement())
  userId     Int
  status     String
  total      Decimal
  createdAt  DateTime @default(now())

  // Índice compuesto (múltiples campos)
  @@index([userId, status])           // Para: WHERE userId = X AND status = Y
  @@index([status, createdAt])        // Para: WHERE status = X ORDER BY createdAt
  @@index([createdAt])                // Para: ORDER BY createdAt DESC
}

// Orden de campos en índice compuesto IMPORTA:
// @@index([userId, status])
//   ✅ Rápido: WHERE userId = 1
//   ✅ Rápido: WHERE userId = 1 AND status = 'pending'
//   ❌ No ayuda: WHERE status = 'pending' (sin userId)

// ==========================================
// 3. ÍNDICES CON NOMBRES CUSTOM
// ==========================================

model Product {
  id       Int    @id @default(autoincrement())
  name     String
  category String
  price    Decimal

  // Nombrar índices para identificarlos fácilmente
  @@index([category], name: "idx_product_category")
  @@index([price], name: "idx_product_price")
  @@index([category, price], name: "idx_product_category_price")
}

// ¿Por qué nombres custom?
// - Más fácil identificar en EXPLAIN ANALYZE
// - Mejor para debugging
// - Consistencia en naming conventions

// ==========================================
// 4. UNIQUE CONSTRAINTS
// ==========================================

model Account {
  id       Int    @id @default(autoincrement())

  // Constraint único en campo individual
  email    String @unique
  username String @unique

  // Constraint único compuesto
  // Un usuario puede tener el mismo email en diferentes tenants
  tenantId Int

  @@unique([email, tenantId], name: "unique_email_per_tenant")
  @@unique([username, tenantId])
}

// @unique vs @@unique:
// @unique         → Campo individual
// @@unique([...]) → Múltiples campos (combinación única)

// ==========================================
// 5. RELACIONES Y FOREIGN KEYS
// ==========================================

model Post {
  id       Int    @id @default(autoincrement())
  title    String
  authorId Int

  // Relación con comportamiento en eliminación
  author User @relation(fields: [authorId], references: [id], 
                       onDelete: Cascade,    // ⚠️ MUY IMPORTANTE
                       onUpdate: Cascade)

  @@index([authorId])  // ✅ SIEMPRE indexar foreign keys
}

model Comment {
  id     Int @id @default(autoincrement())
  text   String
  postId Int
  userId Int

  post Post @relation(fields: [postId], references: [id], 
                     onDelete: Cascade)
  user User @relation(fields: [userId], references: [id], 
                     onDelete: SetNull)  // Mantiene comentario, elimina referencia

  @@index([postId])
  @@index([userId])
}

// ==========================================
// 6. COMPORTAMIENTOS onDelete
// ==========================================

// Cascade: Elimina registros relacionados
model Author {
  id    Int    @id
  posts Post[] // Al eliminar autor, se eliminan sus posts
}

model Post {
  id       Int    @id
  authorId Int
  author   Author @relation(fields: [authorId], references: [id], 
                           onDelete: Cascade)
}
// DELETE FROM Author WHERE id = 1
// → Elimina automáticamente todos los Post donde authorId = 1

// Restrict: Impide eliminación si hay registros relacionados
model Category {
  id       Int       @id
  products Product[]
}

model Product {
  id         Int      @id
  categoryId Int
  category   Category @relation(fields: [categoryId], references: [id], 
                              onDelete: Restrict)
}
// DELETE FROM Category WHERE id = 1
// → ERROR si hay productos con categoryId = 1

// SetNull: Elimina pero pone NULL en foreign key
model Brand {
  id       Int       @id
  products Product[]
}

model Product {
  id      Int    @id
  brandId Int?   // ⚠️ Debe ser nullable
  brand   Brand? @relation(fields: [brandId], references: [id], 
                          onDelete: SetNull)
}
// DELETE FROM Brand WHERE id = 1
// → UPDATE Product SET brandId = NULL WHERE brandId = 1

// NoAction: Similar a Restrict (comportamiento por defecto)
model Supplier {
  id       Int       @id
  products Product[]
}

model Product {
  id         Int      @id
  supplierId Int
  supplier   Supplier @relation(fields: [supplierId], references: [id], 
                              onDelete: NoAction)
}

// ==========================================
// 7. COMPORTAMIENTOS onUpdate
// ==========================================

model User {
  id       Int     @id @default(autoincrement())
  orders   Order[]
}

model Order {
  id     Int  @id
  userId Int
  user   User @relation(fields: [userId], references: [id], 
                       onUpdate: Cascade)  // Si cambia User.id, actualiza Order.userId
}

// onUpdate raramente se usa porque:
// - Primary keys rara vez cambian
// - Si usas autoincrement o UUID, nunca cambian

// ==========================================
// 8. CHECK CONSTRAINTS (Validaciones a nivel DB)
// ==========================================

// ⚠️ Prisma NO soporta CHECK constraints directamente en schema
// Debes crearlos con SQL crudo en migraciones

model Product {
  id    Int     @id
  price Decimal
  stock Int

  // ❌ NO EXISTE EN PRISMA:
  // @@check(price > 0)
  // @@check(stock >= 0)
}

// Solución: Crear migración SQL personalizada
// prisma/migrations/XXX_add_check_constraints/migration.sql
/*
ALTER TABLE Product 
ADD CONSTRAINT price_positive CHECK (price > 0);

ALTER TABLE Product 
ADD CONSTRAINT stock_non_negative CHECK (stock >= 0);
*/

// ==========================================
// 9. FULL-TEXT SEARCH INDEXES
// ==========================================

// Solo PostgreSQL y MySQL
model Article {
  id      Int    @id
  title   String
  content String @db.Text

  // PostgreSQL: índice GIN para búsqueda full-text
  // @@fulltext([title, content])  // MySQL/PostgreSQL
}

// SQLite no soporta full-text nativo en Prisma
// Alternativa: usar LIKE o FTS5 con SQL crudo

// ==========================================
// 10. ÍNDICES PARCIALES (PostgreSQL)
// ==========================================

// ⚠️ No soportado directamente en Prisma
// Crear con migración SQL custom

model Order {
  id        Int      @id
  status    String
  createdAt DateTime

  // Queremos índice SOLO para órdenes activas
  // @@index([status], where: status != 'cancelled')  // ❌ NO EXISTE
}

// Solución: SQL en migración
/*
CREATE INDEX idx_active_orders 
ON "Order" (status) 
WHERE status != 'cancelled';
*/

// ==========================================
// 11. EJEMPLO COMPLETO: E-COMMERCE
// ==========================================

model Customer {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  firstName String
  lastName  String
  phone     String?

  orders    Order[]
  addresses Address[]

  @@index([email])
  @@index([lastName, firstName])
}

model Address {
  id         Int      @id @default(autoincrement())
  customerId Int
  street     String
  city       String
  state      String
  zipCode    String
  country    String   @default("US")
  isDefault  Boolean  @default(false)

  customer   Customer @relation(fields: [customerId], references: [id], 
                              onDelete: Cascade)

  // Un cliente no puede tener dos direcciones idénticas
  @@unique([customerId, street, city, zipCode])
  @@index([customerId])
  @@index([city, state])
}

model Order {
  id          Int      @id @default(autoincrement())
  orderNumber String   @unique @default(cuid())
  customerId  Int
  status      String   @default("pending")
  total       Decimal  @db.Decimal(10, 2)
  createdAt   DateTime @default(now())

  customer    Customer    @relation(fields: [customerId], references: [id], 
                                   onDelete: Restrict)  // No borrar cliente si tiene órdenes
  items       OrderItem[]

  @@index([customerId])
  @@index([status])
  @@index([createdAt])
  @@index([customerId, status])  // Queries comunes
}

model Product {
  id          Int         @id @default(autoincrement())
  sku         String      @unique
  name        String
  description String?     @db.Text
  price       Decimal     @db.Decimal(10, 2)
  stock       Int         @default(0)
  categoryId  Int
  isActive    Boolean     @default(true)

  category    Category    @relation(fields: [categoryId], references: [id], 
                                   onDelete: Restrict)
  orderItems  OrderItem[]

  @@index([categoryId])
  @@index([isActive])
  @@index([sku])
}

model Category {
  id       Int       @id @default(autoincrement())
  name     String    @unique
  slug     String    @unique
  products Product[]
}

model OrderItem {
  id        Int     @id @default(autoincrement())
  orderId   Int
  productId Int
  quantity  Int
  price     Decimal @db.Decimal(10, 2)  // Precio al momento de compra

  order     Order   @relation(fields: [orderId], references: [id], 
                            onDelete: Cascade)
  product   Product @relation(fields: [productId], references: [id], 
                            onDelete: Restrict)  // No borrar producto si está en órdenes

  // Un producto solo puede aparecer una vez por orden
  @@unique([orderId, productId])
  @@index([orderId])
  @@index([productId])
}

// ==========================================
// MEJORES PRÁCTICAS - ÍNDICES
// ==========================================

// ✅ DO:
// 1. Indexar TODAS las foreign keys
// 2. Indexar campos usados en WHERE frecuentemente
// 3. Crear índices compuestos para queries comunes
// 4. Usar EXPLAIN ANALYZE para verificar uso de índices
// 5. Monitorear tamaño de índices en producción

// ❌ DON'T:
// 1. Crear índices en tablas pequeñas (<1000 rows)
// 2. Indexar campos que cambian constantemente
// 3. Crear demasiados índices (ralentizan INSERTs/UPDATEs)
// 4. Ignorar el orden en índices compuestos
// 5. Crear índices sin medir su impacto

// ==========================================
// MEJORES PRÁCTICAS - onDelete
// ==========================================

// ✅ Cascade:
// - Datos jerárquicos (User → Posts → Comments)
// - Datos que no tienen sentido sin el padre
// - Limpieza automática

// ✅ Restrict:
// - Prevenir eliminaciones accidentales
// - Datos críticos del negocio
// - Auditoría requerida

// ✅ SetNull:
// - Cuando la relación es opcional
// - Datos históricos que deben conservarse
// - Referencias soft

// ✅ NoAction:
// - Comportamiento por defecto
// - Cuando quieres control manual
```

# 3 GUÍA COMPLETA: MIGRACIONES EN PRISMA

## ¿QUÉ SON LAS MIGRACIONES?

Las migraciones son **cambios versionados** en el schema de la base de datos. Cada migración representa un paso en la evolución del schema.

### Flujo de Trabajo

```
1. Modificas schema.prisma
2. Ejecutas: npx prisma migrate dev --name descripcion_cambio
3. Prisma genera SQL automáticamente
4. La migración se aplica a la DB
5. Se genera código TypeScript actualizado
```

---

## COMANDOS PRINCIPALES

### 1. Crear Nueva Migración

```bash
# Desarrollo (crea migración + aplica + genera client)
npx prisma migrate dev --name add_user_phone

# ¿Qué hace?
# 1. Compara schema.prisma con la DB actual
# 2. Genera SQL de migración en prisma/migrations/
# 3. Aplica la migración a la DB
# 4. Regenera Prisma Client
```

### 2. Aplicar Migraciones en Producción

```bash
# Producción (solo aplica migraciones existentes)
npx prisma migrate deploy

# ⚠️ NUNCA uses migrate dev en producción
# migrate deploy no regenera el client
```

### 3. Ver Estado de Migraciones

```bash
# Ver qué migraciones están aplicadas
npx prisma migrate status

# Output:
# Database: up to date
# 3 migrations applied:
#   20231201_init
#   20231202_add_user_phone
#   20231203_add_post_slug
```

### 4. Resetear Base de Datos

```bash
# ⚠️ ELIMINA TODOS LOS DATOS
npx prisma migrate reset

# ¿Qué hace?
# 1. Elimina la base de datos
# 2. Crea una nueva base de datos vacía
# 3. Aplica todas las migraciones desde el principio
# 4. Ejecuta seed (si existe)
```

### 5. Ver Diferencias sin Aplicar

```bash
# Ver qué SQL se generaría sin aplicar
npx prisma migrate diff \
  --from-schema-datamodel prisma/schema.prisma \
  --to-schema-datasource prisma/schema.prisma \
  --script

# Útil para review antes de aplicar
```

### 6. Resolver Conflictos

```bash
# Marcar migración como aplicada sin ejecutarla
npx prisma migrate resolve --applied "20231201_add_field"

# Marcar como revertida
npx prisma migrate resolve --rolled-back "20231201_add_field"
```

---

## ESTRUCTURA DE MIGRACIONES

### Directorio de Migraciones

```
prisma/
├── schema.prisma
└── migrations/
    ├── migration_lock.toml           # Lock file (no editar)
    ├── 20231201120000_init/
    │   └── migration.sql             # SQL generado
    ├── 20231202140000_add_user_phone/
    │   └── migration.sql
    └── 20231203160000_add_post_slug/
        └── migration.sql
```

### Ejemplo de Migración Generada

**Cambio en schema.prisma:**

```prisma
model User {
  id    Int    @id @default(autoincrement())
  email String @unique
  name  String
  phone String? // ← NUEVO CAMPO
}
```

**SQL Generado (SQLite):**

```sql
-- migration.sql
-- CreateTable o AlterTable
ALTER TABLE "User" ADD COLUMN "phone" TEXT;
```

**SQL Generado (PostgreSQL):**

```sql
-- migration.sql
ALTER TABLE "User" ADD COLUMN "phone" VARCHAR(255);
```

---

## CASOS COMUNES DE MIGRACIONES

### 1. Agregar Campo Nuevo

**Schema:**

```prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  phone     String?  // Nuevo campo nullable
  createdAt DateTime @default(now()) // Nuevo con default
}
```

**Comando:**

```bash
npx prisma migrate dev --name add_user_fields
```

**SQL Generado:**

```sql
ALTER TABLE "User" ADD COLUMN "phone" TEXT;
ALTER TABLE "User" ADD COLUMN "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP;
```

### 2. Hacer Campo Requerido (nullable → required)

**⚠️ PROBLEMA: Si hay datos existentes con NULL, falla**

**Schema cambio:**

```prisma
model User {
  phone String?  // Era nullable
}
```

↓

```prisma
model User {
  phone String   // Ahora required
}
```

**Solución A: Migración en 2 pasos**

```bash
# Paso 1: Agregar campo con valor default
npx prisma migrate dev --name add_phone_with_default
```

Editar `migration.sql`:

```sql
ALTER TABLE "User" ADD COLUMN "phone" TEXT NOT NULL DEFAULT 'N/A';
```

```bash
# Paso 2: Quitar default en schema.prisma y migrar
npx prisma migrate dev --name remove_phone_default
```

**Solución B: Data migration manual**

Ver sección "Data Migrations" más abajo.

### 3. Renombrar Campo

**⚠️ Prisma NO detecta renombres, cree que eliminas + agregas**

**Schema:**

```prisma
model User {
  fullName String  // Era "name", ahora "fullName"
}
```

**SQL que Prisma generaría (MAL):**

```sql
-- ❌ Prisma piensa que es eliminar + crear
ALTER TABLE "User" DROP COLUMN "name";
ALTER TABLE "User" ADD COLUMN "fullName" TEXT;
-- ⚠️ PIERDES DATOS!
```

**Solución: Editar migration.sql manualmente**

```bash
npx prisma migrate dev --name rename_name_to_fullname --create-only
# --create-only: Crea migración pero NO la aplica
```

Editar `prisma/migrations/XXX_rename/migration.sql`:

```sql
-- ✅ Renombrar columna (preserva datos)
-- SQLite
ALTER TABLE "User" RENAME COLUMN "name" TO "fullName";

-- PostgreSQL
ALTER TABLE "User" RENAME COLUMN "name" TO "fullName";

-- MySQL
ALTER TABLE User CHANGE name fullName VARCHAR(255);
```

Luego aplicar:

```bash
npx prisma migrate dev
```

### 4. Cambiar Tipo de Dato

**Schema:**

```prisma
model Product {
  price Float  // Era Decimal, ahora Float
}
```

**SQL Generado:**

```sql
-- PostgreSQL
ALTER TABLE "Product" ALTER COLUMN "price" SET DATA TYPE DOUBLE PRECISION;

-- SQLite (más complejo, requiere recrear tabla)
-- Ver documentación SQLite
```

⚠️ **Cuidado con conversiones de tipos:**

- String → Int: Falla si hay texto no numérico
- Int → String: Generalmente seguro
- Float → Decimal: Puede perder precisión

### 5. Agregar Restricción Unique

**Schema:**

```prisma
model User {
  email String @unique  // Antes no era unique
}
```

**SQL:**

```sql
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
```

⚠️ **Falla si hay duplicados existentes**

**Solución:**

```bash
# Crear migración pero no aplicar
npx prisma migrate dev --name add_email_unique --create-only
```

Editar para limpiar duplicados primero:

```sql
-- 1. Encontrar y eliminar duplicados
DELETE FROM "User" a USING "User" b
WHERE a.id > b.id AND a.email = b.email;

-- 2. Crear constraint
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
```

### 6. Agregar Foreign Key / Relación

**Schema:**

```prisma
model Post {
  id       Int  @id @default(autoincrement())
  authorId Int  // Nuevo
  author   User @relation(fields: [authorId], references: [id])
}
```

**SQL:**

```sql
-- Agregar columna
ALTER TABLE "Post" ADD COLUMN "authorId" INTEGER NOT NULL;

-- Crear índice
CREATE INDEX "Post_authorId_idx" ON "Post"("authorId");

-- Crear foreign key
ALTER TABLE "Post" 
ADD CONSTRAINT "Post_authorId_fkey" 
FOREIGN KEY ("authorId") REFERENCES "User"("id") 
ON DELETE CASCADE ON UPDATE CASCADE;
```

⚠️ **Problema: authorId NOT NULL pero posts existentes no tienen autor**

**Solución:**

```sql
-- Opción 1: Hacer nullable temporalmente
ALTER TABLE "Post" ADD COLUMN "authorId" INTEGER;
-- Luego actualizar datos
UPDATE "Post" SET "authorId" = 1 WHERE "authorId" IS NULL;
-- Finalmente hacer NOT NULL
ALTER TABLE "Post" ALTER COLUMN "authorId" SET NOT NULL;

-- Opción 2: Eliminar posts huérfanos
DELETE FROM "Post" WHERE "authorId" IS NULL;
```

---

## DATA MIGRATIONS (Migraciones de Datos)

### ¿Qué son?

Cambios que **transforman datos existentes**, no solo el schema.

### Ejemplo: Dividir Campo "name" en "firstName" y "lastName"

**Paso 1: Agregar nuevos campos**

Schema:

```prisma
model User {
  name      String    // Antiguo
  firstName String?   // Nuevo
  lastName  String?   // Nuevo
}
```

```bash
npx prisma migrate dev --name add_first_last_name
```

**Paso 2: Migrar datos**

Editar `migration.sql`:

```sql
-- Agregar columnas
ALTER TABLE "User" ADD COLUMN "firstName" TEXT;
ALTER TABLE "User" ADD COLUMN "lastName" TEXT;

-- ✅ MIGRAR DATOS
UPDATE "User" 
SET 
  "firstName" = SUBSTR(name, 1, INSTR(name, ' ') - 1),
  "lastName" = SUBSTR(name, INSTR(name, ' ') + 1)
WHERE name LIKE '% %';

-- Para nombres sin espacio
UPDATE "User" 
SET "firstName" = name
WHERE "lastName" IS NULL;
```

**Paso 3: Eliminar campo antiguo**

Schema:

```prisma
model User {
  // name String    // ← ELIMINAR
  firstName String
  lastName  String
}
```

```bash
npx prisma migrate dev --name remove_old_name_field
```

### Ejemplo 2: Cambiar Enum Values

**Problema: Cambiar "PENDING" → "DRAFT"**

```prisma
enum OrderStatus {
  DRAFT      // Era PENDING
  PROCESSING
  COMPLETED
}
```

**Migración:**

```sql
-- 1. Agregar nuevo valor
ALTER TYPE "OrderStatus" ADD VALUE 'DRAFT';

-- 2. Migrar datos
UPDATE "Order" SET status = 'DRAFT' WHERE status = 'PENDING';

-- 3. Eliminar valor antiguo (difícil en PostgreSQL)
-- Requiere recrear el enum o usar migraciones complejas
```

---

## ESTRATEGIAS PARA PRODUCCIÓN

### 1. Migraciones Sin Downtime

**Estrategia: Backward Compatible Migrations**

#### Paso 1: Agregar campo opcional

```prisma
model User {
  email    String
  newEmail String?  // Opcional al principio
}
```

Deploy: ✅ Aplicación funciona con o sin el campo

#### Paso 2: Código usa nuevo campo

```typescript
// Nueva versión del código usa newEmail
const email = user.newEmail || user.email;
```

Deploy: ✅ Funciona con ambos campos

#### Paso 3: Migrar datos

```sql
UPDATE User SET newEmail = email WHERE newEmail IS NULL;
```

Deploy: ✅ Datos migrados

#### Paso 4: Hacer campo requerido

```prisma
model User {
  newEmail String  // Ya no nullable
}
```

Deploy: ✅ Seguro, todos los registros tienen valor

#### Paso 5: Eliminar campo antiguo

```prisma
model User {
  newEmail String
  // email String  ← Eliminar
}
```

Deploy: ✅ Código ya no usa el campo antiguo

### 2. Rollback de Migraciones

**Prisma NO tiene rollback automático**

Opciones:

**A. Restaurar desde backup**

```bash
# Backup antes de migrar
pg_dump mydb > backup.sql

# Si algo falla
psql mydb < backup.sql
```

**B. Migración inversa manual**

Crear migración que revierte cambios:

```bash
npx prisma migrate dev --name revert_previous_change --create-only
```

Editar SQL para revertir:

```sql
-- Si agregaste columna, elimínala
ALTER TABLE "User" DROP COLUMN "phone";

-- Si eliminaste, agrégala de vuelta
ALTER TABLE "User" ADD COLUMN "oldField" TEXT;
```

**C. Reset completo (solo desarrollo)**

```bash
npx prisma migrate reset
```

### 3. Migraciones en CI/CD

**Pipeline típico:**

```yaml
# .github/workflows/deploy.yml
jobs:
  migrate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2

      # 1. Instalar dependencias
      - run: npm ci

      # 2. Aplicar migraciones
      - run: npx prisma migrate deploy
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}

      # 3. Verificar estado
      - run: npx prisma migrate status
```

**Mejores prácticas CI/CD:**

- ✅ Migrar antes de deployar código
- ✅ Hacer backup automático antes de migrar
- ✅ Tener plan de rollback
- ✅ Monitorear migraciones largas
- ❌ NO usar `migrate dev` en CI/CD
- ❌ NO aplicar migraciones manualmente

---

## INTROSPECCIÓN (DB → Schema)

### ¿Qué es?

Generar `schema.prisma` desde una base de datos existente.

### Caso de Uso

Tienes una DB legacy y quieres usar Prisma.

### Comando

```bash
# Generar schema desde DB
npx prisma db pull
```

### Ejemplo

**Base de datos existente:**

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255)
);
```

**Schema generado:**

```prisma
model users {
  id    Int     @id @default(autoincrement())
  email String  @unique @db.VarChar(255)
  name  String? @db.VarChar(255)
}
```

### Limpiar Schema Generado

```bash
# 1. Pull desde DB
npx prisma db pull

# 2. Formatear
npx prisma format

# 3. Renombrar modelos manualmente
# users → User
# posts → Post

# 4. Validar
npx prisma validate
```

---

## BASELINE DE MIGRACIONES

### Problema

Tienes DB en producción sin migraciones de Prisma.

### Solución: Baselining

```bash
# 1. Generar schema desde DB existente
npx prisma db pull

# 2. Crear migración inicial sin aplicar
npx prisma migrate dev --name baseline --create-only

# 3. Marcar como aplicada en producción
npx prisma migrate resolve --applied baseline
```

**Resultado:** Prisma sabe que la DB ya tiene ese schema.

---

## PROBLEMAS COMUNES Y SOLUCIONES

### 1. "Migration failed to apply"

**Causa:** SQL generado es inválido o DB está en mal estado

**Solución:**

```bash
# Ver detalles del error
npx prisma migrate status

# Resolver manualmente
npx prisma migrate resolve --applied "nombre_migracion"

# O reset (desarrollo)
npx prisma migrate reset
```

### 2. "Database is not in sync with schema"

**Causa:** Alguien modificó DB manualmente

**Solución:**

```bash
# Opción 1: Pull cambios de DB
npx prisma db pull

# Opción 2: Resetear DB con schema
npx prisma migrate reset
```

### 3. Conflictos en Git

**Causa:** Dos desarrolladores crearon migraciones al mismo tiempo

**Solución:**

```bash
# 1. Pull de main
git pull origin main

# 2. Reset local
npx prisma migrate reset

# 3. Aplicar todas las migraciones
npx prisma migrate dev
```

### 4. Migración muy lenta en producción

**Causa:** Tabla muy grande, ALTER TABLE demora

**Solución:**

- Hacer migración en horario de bajo tráfico
- Usar técnicas de zero-downtime (ver arriba)
- Considerar particionado de tablas
- Usar herramientas como gh-ost o pt-online-schema-change

---

## MEJORES PRÁCTICAS

### DO ✅

1. **Nombre descriptivo:** `add_user_email_index` no `migration_1`
2. **Una cosa por migración:** No mezclar 10 cambios
3. **Backup antes de migrar en producción**
4. **Probar migraciones en staging primero**
5. **Review SQL generado:** No confiar ciegamente
6. **Usar `--create-only` para cambios complejos**
7. **Versionar migraciones en Git**
8. **Documentar data migrations complejas**

### DON'T ❌

1. **NO edites migraciones aplicadas**
2. **NO uses `migrate dev` en producción**
3. **NO hagas cambios manuales en producción**
4. **NO ignores warnings de Prisma**
5. **NO elimines directorio migrations**
6. **NO uses `db push` en producción** (solo para prototipado)
7. **NO modifiques `migration_lock.toml`**

---

## COMANDOS ÚTILES DE REFERENCIA

```bash
# Desarrollo
npx prisma migrate dev --name descripcion
npx prisma migrate reset
npx prisma db push  # Prototyping rápido (no crea migraciones)

# Producción
npx prisma migrate deploy
npx prisma migrate status

# Debugging
npx prisma migrate diff
npx prisma migrate resolve --applied "nombre"
npx prisma migrate resolve --rolled-back "nombre"

# Introspección
npx prisma db pull

# Utilidades
npx prisma format
npx prisma validate
npx prisma generate
```

# 4 EJEMPLOS COMPLETOS DE SCHEMAS REALES EN PRISMA

## EJEMPLO 1: BLOG / CMS

```typescript
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String
  name          String
  avatar        String?
  bio           String?   @db.Text
  role          UserRole  @default(AUTHOR)
  isActive      Boolean   @default(true)
  emailVerified DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  posts         Post[]
  comments      Comment[]
  sessions      Session[]

  @@index([email])
  @@index([role])
}

enum UserRole {
  ADMIN
  EDITOR
  AUTHOR
  SUBSCRIBER
}

model Session {
  id        String   @id @default(cuid())
  userId    String
  token     String   @unique
  expiresAt DateTime
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([token])
  @@index([expiresAt])
}

model Post {
  id              String       @id @default(cuid())
  title           String
  slug            String       @unique
  excerpt         String?      @db.VarChar(500)
  content         String       @db.Text
  coverImage      String?
  status          PostStatus   @default(DRAFT)
  publishedAt     DateTime?
  viewCount       Int          @default(0)
  readingTime     Int?         // En minutos
  seoTitle        String?      @db.VarChar(60)
  seoDescription  String?      @db.VarChar(160)
  authorId        String
  createdAt       DateTime     @default(now())
  updatedAt       DateTime     @updatedAt

  author          User         @relation(fields: [authorId], references: [id], onDelete: Restrict)
  comments        Comment[]
  tags            PostTag[]
  categories      PostCategory[]

  @@index([authorId])
  @@index([status])
  @@index([publishedAt])
  @@index([slug])
  @@index([status, publishedAt])  // Para filtrar posts publicados
}

enum PostStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

model Category {
  id          String         @id @default(cuid())
  name        String         @unique
  slug        String         @unique
  description String?
  posts       PostCategory[]

  @@index([slug])
}

model Tag {
  id    String    @id @default(cuid())
  name  String    @unique
  slug  String    @unique
  posts PostTag[]

  @@index([slug])
}

model PostCategory {
  id         String   @id @default(cuid())
  postId     String
  categoryId String

  post       Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  category   Category @relation(fields: [categoryId], references: [id], onDelete: Cascade)

  @@unique([postId, categoryId])
  @@index([postId])
  @@index([categoryId])
}

model PostTag {
  id     String @id @default(cuid())
  postId String
  tagId  String

  post   Post   @relation(fields: [postId], references: [id], onDelete: Cascade)
  tag    Tag    @relation(fields: [tagId], references: [id], onDelete: Cascade)

  @@unique([postId, tagId])
  @@index([postId])
  @@index([tagId])
}

model Comment {
  id        String   @id @default(cuid())
  content   String   @db.Text
  postId    String
  authorId  String
  parentId  String?  // Para respuestas anidadas
  isApproved Boolean @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  post      Post      @relation(fields: [postId], references: [id], onDelete: Cascade)
  author    User      @relation(fields: [authorId], references: [id], onDelete: Cascade)
  parent    Comment?  @relation("CommentReplies", fields: [parentId], references: [id], onDelete: Cascade)
  replies   Comment[] @relation("CommentReplies")

  @@index([postId])
  @@index([authorId])
  @@index([parentId])
  @@index([isApproved])
}

```

## EJEMPLO 2: EJEMPLO 2: E-COMMERCE

```typescript
model Customer {
  id          String    @id @default(cuid())
  email       String    @unique
  firstName   String
  lastName    String
  phone       String?
  dateOfBirth DateTime? @db.Date
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  orders      Order[]
  addresses   Address[]
  cart        Cart?
  wishlist    Wishlist?
  reviews     Review[]

  @@index([email])
  @@index([lastName, firstName])
}

model Address {
  id         String   @id @default(cuid())
  customerId String
  type       AddressType @default(SHIPPING)
  firstName  String
  lastName   String
  street1    String
  street2    String?
  city       String
  state      String
  zipCode    String
  country    String   @default("US")
  phone      String?
  isDefault  Boolean  @default(false)
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  customer   Customer @relation(fields: [customerId], references: [id], onDelete: Cascade)
  orders     Order[]  @relation("ShippingAddress")

  @@index([customerId])
  @@index([customerId, isDefault])
}

enum AddressType {
  SHIPPING
  BILLING
}

model Product {
  id            String    @id @default(cuid())
  sku           String    @unique
  name          String
  slug          String    @unique
  description   String?   @db.Text
  price         Decimal   @db.Decimal(10, 2)
  comparePrice  Decimal?  @db.Decimal(10, 2)
  cost          Decimal   @db.Decimal(10, 2)
  stock         Int       @default(0)
  lowStockAlert Int       @default(5)
  weight        Decimal?  @db.Decimal(8, 2) // En kg
  categoryId    String
  brandId       String?
  isActive      Boolean   @default(true)
  isFeatured    Boolean   @default(false)
  images        Json      @default("[]")  // Array de URLs
  metadata      Json?     // Atributos custom (color, talla, etc.)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  category      Category  @relation(fields: [categoryId], references: [id], onDelete: Restrict)
  brand         Brand?    @relation(fields: [brandId], references: [id], onDelete: SetNull)
  orderItems    OrderItem[]
  cartItems     CartItem[]
  wishlistItems WishlistItem[]
  reviews       Review[]

  @@index([categoryId])
  @@index([brandId])
  @@index([sku])
  @@index([slug])
  @@index([isActive])
  @@index([isActive, isFeatured])
}

model Brand {
  id       String    @id @default(cuid())
  name     String    @unique
  slug     String    @unique
  logo     String?
  products Product[]

  @@index([slug])
}

model Order {
  id              String      @id @default(cuid())
  orderNumber     String      @unique @default(cuid())
  customerId      String
  shippingAddressId String
  status          OrderStatus @default(PENDING)
  subtotal        Decimal     @db.Decimal(10, 2)
  tax             Decimal     @db.Decimal(10, 2)
  shipping        Decimal     @db.Decimal(10, 2)
  total           Decimal     @db.Decimal(10, 2)
  paymentMethod   String?
  paymentStatus   PaymentStatus @default(PENDING)
  paidAt          DateTime?
  shippedAt       DateTime?
  deliveredAt     DateTime?
  notes           String?     @db.Text
  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @updatedAt

  customer        Customer    @relation(fields: [customerId], references: [id], onDelete: Restrict)
  shippingAddress Address     @relation("ShippingAddress", fields: [shippingAddressId], references: [id], onDelete: Restrict)
  items           OrderItem[]

  @@index([customerId])
  @@index([orderNumber])
  @@index([status])
  @@index([paymentStatus])
  @@index([createdAt])
  @@index([customerId, status])
}

enum OrderStatus {
  PENDING
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
  REFUNDED
}

enum PaymentStatus {
  PENDING
  PAID
  FAILED
  REFUNDED
}

model OrderItem {
  id        String  @id @default(cuid())
  orderId   String
  productId String
  quantity  Int
  price     Decimal @db.Decimal(10, 2)  // Precio al momento de compra
  discount  Decimal @db.Decimal(10, 2) @default(0)

  order     Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product   Product @relation(fields: [productId], references: [id], onDelete: Restrict)

  @@unique([orderId, productId])
  @@index([orderId])
  @@index([productId])
}

model Cart {
  id         String     @id @default(cuid())
  customerId String     @unique
  createdAt  DateTime   @default(now())
  updatedAt  DateTime   @updatedAt

  customer   Customer   @relation(fields: [customerId], references: [id], onDelete: Cascade)
  items      CartItem[]

  @@index([customerId])
}

model CartItem {
  id        String   @id @default(cuid())
  cartId    String
  productId String
  quantity  Int      @default(1)
  addedAt   DateTime @default(now())

  cart      Cart     @relation(fields: [cartId], references: [id], onDelete: Cascade)
  product   Product  @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@unique([cartId, productId])
  @@index([cartId])
  @@index([productId])
}

model Wishlist {
  id         String         @id @default(cuid())
  customerId String         @unique
  createdAt  DateTime       @default(now())

  customer   Customer       @relation(fields: [customerId], references: [id], onDelete: Cascade)
  items      WishlistItem[]

  @@index([customerId])
}

model WishlistItem {
  id         String   @id @default(cuid())
  wishlistId String
  productId  String
  addedAt    DateTime @default(now())

  wishlist   Wishlist @relation(fields: [wishlistId], references: [id], onDelete: Cascade)
  product    Product  @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@unique([wishlistId, productId])
  @@index([wishlistId])
  @@index([productId])
}

model Review {
  id         String   @id @default(cuid())
  productId  String
  customerId String
  rating     Int      // 1-5
  title      String?
  comment    String?  @db.Text
  isVerified Boolean  @default(false) // Compra verificada
  isApproved Boolean  @default(false)
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  product    Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  customer   Customer @relation(fields: [customerId], references: [id], onDelete: Cascade)

  @@unique([productId, customerId])
  @@index([productId])
  @@index([customerId])
  @@index([rating])
  @@index([isApproved])
}

```

## EJEMPLO 3: SaaS / MULTI-TENANT

```typescript
model Organization {
  id          String   @id @default(cuid())
  name        String
  slug        String   @unique
  domain      String?  @unique
  plan        PlanType @default(FREE)
  status      OrgStatus @default(ACTIVE)
  maxUsers    Int      @default(5)
  maxProjects Int      @default(3)
  settings    Json     @default("{}")
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  members     OrganizationMember[]
  projects    Project[]
  invites     Invite[]

  @@index([slug])
  @@index([domain])
}

enum PlanType {
  FREE
  STARTER
  PROFESSIONAL
  ENTERPRISE
}

enum OrgStatus {
  ACTIVE
  SUSPENDED
  CANCELLED
}

model OrganizationMember {
  id             String   @id @default(cuid())
  organizationId String
  userId         String
  role           MemberRole @default(MEMBER)
  joinedAt       DateTime @default(now())

  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  user           User         @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([organizationId, userId])
  @@index([organizationId])
  @@index([userId])
}

enum MemberRole {
  OWNER
  ADMIN
  MEMBER
  VIEWER
}

model Project {
  id             String   @id @default(cuid())
  name           String
  slug           String
  description    String?  @db.Text
  organizationId String
  status         ProjectStatus @default(ACTIVE)
  createdBy      String
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt

  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  tasks          Task[]

  @@unique([organizationId, slug])
  @@index([organizationId])
  @@index([status])
}

enum ProjectStatus {
  ACTIVE
  ARCHIVED
  COMPLETED
}

model Task {
  id          String     @id @default(cuid())
  title       String
  description String?    @db.Text
  projectId   String
  assigneeId  String?
  status      TaskStatus @default(TODO)
  priority    Priority   @default(MEDIUM)
  dueDate     DateTime?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  project     Project    @relation(fields: [projectId], references: [id], onDelete: Cascade)

  @@index([projectId])
  @@index([assigneeId])
  @@index([status])
  @@index([dueDate])
}

enum TaskStatus {
  TODO
  IN_PROGRESS
  IN_REVIEW
  DONE
}

enum Priority {
  LOW
  MEDIUM
  HIGH
  URGENT
}

model Invite {
  id             String   @id @default(cuid())
  email          String
  organizationId String
  role           MemberRole @default(MEMBER)
  token          String   @unique
  expiresAt      DateTime
  acceptedAt     DateTime?
  createdAt      DateTime @default(now())

  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)

  @@unique([organizationId, email])
  @@index([token])
  @@index([expiresAt])
}
```



## MEJORES PRÁCTICAS APLICADAS

✅ CUIDs para IDs (mejor que autoincrement en sistemas distribuidos)
✅ Timestamps (createdAt, updatedAt)
✅ Índices en foreign keys
✅ Índices compuestos para queries comunes
✅ onDelete apropiado (Cascade, Restrict, SetNull)
✅ Enums para estados limitados
✅ Unique constraints para prevenir duplicados
✅ Campos nullable apropiados
✅ Tipos específicos de DB (@db.Decimal, @db.Text)
✅ Nombres descriptivos y consistentes
