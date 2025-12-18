# Documentación de Endpoints - Practicas de consultas con Prisma ORM

A continuación se detallan todos los endpoints disponibles con sus métodos del controlador correspondientes y ejemplos de uso.

---

## NIVEL 1 - CONSULTAS BÁSICAS

**Sinopsis:** Introducción a la recuperación de datos elemental desde una única tabla.

**Objetivos de aprendizaje:**

- Comprender la diferencia entre búsqueda única y múltiple.
- Manejar resultados nulos y registros no encontrados.

**Métodos a enfocar:**

- `findMany()`
- `findUnique()`
- `findFirst()`

---

### 📂 **1.1 | Obtener todos los usuarios**

---

- **Método del controlador:** `findAll()`
- **Endpoint:** `GET /practice/all`
- **Descripción:** Recupera la lista completa de registros de la tabla `User`. Útil para demostraciones de listados generales sin segmentación.

```bash
curl http://localhost:3000/practice/all
```

**Código del Controlador:**

```typescript
@Get('all')
findAll() {
  return this.practiceService.findAll();
}
```

**Código del Servicio:**

```typescript
findAll() {
  return this.prisma.user.findMany();
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User";
```

**Resultado Esperado (basado en semilla):**

```json
[
  { "id": 1, "email": "juan.perez@email.com", "name": "Juan Pérez", "age": 28, "isActive": true },
  { "id": 2, "email": "maria.gonzalez@email.com", "name": "María González", "age": 34, "isActive": true },
  ... // 25 registros en total
]
```

---

### 📂 **1.2 | Buscar usuario por ID**

---

- **Método del controlador:** `findOne()`
- **Endpoint:** `GET /practice/user/:id`
- **Descripción:** Busca un usuario específico mediante su identificador primario (`id`). Es la forma más eficiente y atómica de recuperar un registro único.

```bash
curl http://localhost:3000/practice/user/1
```

**Código del Controlador:**

```typescript
@Get('user/:id')
findOne(@Param('id', ParseIntPipe) id: number) {
  return this.practiceService.findOne(id);
}
```

**Código del Servicio:**

```typescript
findOne(id: number) {
  return this.prisma.user.findUnique({
    where: { id },
  });
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" WHERE "id" = 1 LIMIT 1;
```

**Resultado Esperado:**

```json
{
  "id": 1,
  "email": "juan.perez@email.com",
  "name": "Juan Pérez",
  "age": 28,
  "isActive": true
}
```

---

### 💡 Desafíos Extra - Nivel 1

1. **El Usuario Inexistente**: ¿Qué devuelve el endpoint `1.2` si buscas el ID `999`? Verifica cómo Prisma maneja el `null`.
2. **Exploración de Esquema**: Abre el archivo `prisma/schema.prisma` y compara los campos del modelo `User` con el JSON recibido. ¿Ves algún campo que no esté llegando? (Pista: `createdAt`, `updatedAt`).

## NIVEL 2 - FILTRADO CON WHERE

**Sinopsis:** Uso de la cláusula `where` para segmentar resultados según criterios específicos.

**Objetivos de aprendizaje:**

- Dominar los operadores de comparación básicos (igualdad, desigualdad, mayor/menor qué).
- Implementar búsquedas por rangos y listas de valores.
- Aprender a realizar búsquedas parciales de texto.

**Métodos a enfocar:**

- `equals`
- `gt` / `gte`
- `lt` / `lte`
- `contains` / `startsWith` / `endsWith`
- `in` / `notIn`

---

### 📂 **2.1 | Usuarios activos**

---

- **Método del controlador:** `findActiveUsers()`
- **Endpoint:** `GET /practice/active`
- **Descripción:** Ejemplo básico de filtrado por un campo booleano directo (`isActive = true`).

```bash
curl http://localhost:3000/practice/active
```

**Código del Controlador:**

```typescript
@Get('active')
findActiveUsers() {
  return this.practiceService.findActiveUsers();
}
```

**Código del Servicio:**

```typescript
findActiveUsers() {
  return this.prisma.user.findMany({
    where: {
      isActive: true,
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" WHERE "isActive" = 1; -- En SQLite 1 es true
```

**Resultado Esperado:**

```json
[
  { "id": 1, "name": "Juan Pérez", "isActive": true },
  { "id": 2, "name": "María González", "isActive": true },
  ... // usuarios con isActive: 1 en el seed
]
```

---

### 📂 **2.2 | Buscar por email**

---

- **Método del controlador:** `findByEmail()`
- **Endpoint:** `GET /practice/email/:email`
- **Descripción:** Búsqueda por un campo con restricción `@unique`. Retorna un objeto o `null`.

```bash
curl http://localhost:3000/practice/email/juan.perez@email.com
```

**Código del Controlador:**

```typescript
@Get('email/:email')
findByEmail(@Param('email') email: string) {
  return this.practiceService.findByEmail(email);
}
```

**Código del Servicio:**

```typescript
findByEmail(email: string) {
  return this.prisma.user.findUnique({
    where: { email },
  });
}
```

---

### 📂 **2.3 | Usuarios mayores que una edad (gt)**

---

- **Método del controlador:** `findUsersOlderThan()`
- **Endpoint:** `GET /practice/older-than/:age`
- **Descripción:** Filtra usuarios con edad mayor que el valor especificado

```bash
curl http://localhost:3000/practice/older-than/30
```

**Código del Controlador:**

```typescript
@Get('older-than/:age')
findUsersOlderThan(@Param('age', ParseIntPipe) age: number) {
  return this.practiceService.findUsersOlderThan(age);
}
```

**Código del Servicio:**

```typescript
findUsersOlderThan(age: number) {
  return this.prisma.user.findMany({
    where: {
      age: { gt: age },
    },
  });
}
```

---

### 📂 **2.4 | Usuarios con edad mayor o igual (gte)**

---

- **Método del controlador:** `findUsersAgeGreaterOrEqual()`
- **Endpoint:** `GET /practice/age-gte/:age`
- **Descripción:** Filtra usuarios con edad mayor o igual al valor especificado

```bash
curl http://localhost:3000/practice/age-gte/30
```

**Código del Controlador:**

```typescript
@Get('age-gte/:age')
findUsersAgeGreaterOrEqual(@Param('age', ParseIntPipe) age: number) {
  return this.practiceService.findUsersAgeGreaterOrEqual(age);
}
```

**Código del Servicio:**

```typescript
findUsersAgeGreaterOrEqual(age: number) {
  return this.prisma.user.findMany({
    where: {
      age: { gte: age },
    },
  });
}
```

---

### 📂 **2.5 | Usuarios menores que una edad (lt)**

---

- **Método del controlador:** `findUsersYoungerThan()`
- **Endpoint:** `GET /practice/younger-than/:age`
- **Descripción:** Filtra usuarios con edad menor que el valor especificado

```bash
curl http://localhost:3000/practice/younger-than/25
```

**Código del Controlador:**

```typescript
@Get('younger-than/:age')
findUsersYoungerThan(@Param('age', ParseIntPipe) age: number) {
  return this.practiceService.findUsersYoungerThan(age);
}
```

**Código del Servicio:**

```typescript
findUsersYoungerThan(age: number) {
  return this.prisma.user.findMany({
    where: {
      age: { lt: age },
    },
  });
}
```

---

### 📂 **2.6 | Usuarios con edad menor o igual (lte)**

---

- **Método del controlador:** `findUsersAgeLessOrEqual()`
- **Endpoint:** `GET /practice/age-lte/:age`
- **Descripción:** Filtra usuarios con edad menor o igual al valor especificado

```bash
curl http://localhost:3000/practice/age-lte/25
```

**Código del Controlador:**

```typescript
@Get('age-lte/:age')
findUsersAgeLessOrEqual(@Param('age', ParseIntPipe) age: number) {
  return this.practiceService.findUsersAgeLessOrEqual(age);
}
```

**Código del Servicio:**

```typescript
findUsersAgeLessOrEqual(age: number) {
  return this.prisma.user.findMany({
    where: {
      age: { lte: age },
    },
  });
}
```

---

### 📂 **2.7 | Usuarios con edad diferente de (not)**

---

- **Método del controlador:** `findUsersNotAge()`
- **Endpoint:** `GET /practice/not-age/:age`
- **Descripción:** Filtra usuarios cuya edad NO sea igual al valor especificado

```bash
curl http://localhost:3000/practice/not-age/30
```

**Código del Controlador:**

```typescript
@Get('not-age/:age')
findUsersNotAge(@Param('age', ParseIntPipe) age: number) {
  return this.practiceService.findUsersNotAge(age);
}
```

**Código del Servicio:**

```typescript
findUsersNotAge(age: number) {
  return this.prisma.user.findMany({
    where: {
      age: { not: age },
    },
  });
}
```

---

### 📂 **2.8 | Usuarios sin edad definida (NULL)**

---

- **Método del controlador:** `findUsersWithoutAge()`
- **Endpoint:** `GET /practice/without-age`
- **Descripción:** Filtra usuarios con edad `null`

```bash
curl http://localhost:3000/practice/without-age
```

**Código del Controlador:**

```typescript
@Get('without-age')
findUsersWithoutAge() {
  return this.practiceService.findUsersWithoutAge();
}
```

**Código del Servicio:**

```typescript
findUsersWithoutAge() {
  return this.prisma.user.findMany({
    where: {
      age: null,
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" WHERE "age" IS NULL;
```

**Resultado Esperado (según semilla):**

```json
[
  { "email": "sofia.ruiz@email.com", "name": "Sofía Ruiz", "age": null },
  { "email": "diego.torres@email.com", "name": "Diego Torres", "age": null }
]
```

---

### 📂 **2.9 | Usuarios con edad definida (NOT NULL)**

---

- **Método del controlador:** `findUsersWithAge()`
- **Endpoint:** `GET /practice/with-age`
- **Descripción:** Filtra usuarios con edad diferente de `null`

```bash
curl http://localhost:3000/practice/with-age
```

**Código del Controlador:**

```typescript
@Get('with-age')
findUsersWithAge() {
  return this.practiceService.findUsersWithAge();
}
```

**Código del Servicio:**

```typescript
findUsersWithAge() {
  return this.prisma.user.findMany({
    where: {
      age: { not: null },
    },
  });
}
```

---

### 📂 **2.10 | Usuarios con edades en lista (in)**

---

- **Método del controlador:** `findUsersByAges()`
- **Endpoint:** `GET /practice/by-ages?ages=...`
- **Descripción:** Filtra usuarios cuya edad esté en la lista especificada

```bash
curl http://localhost:3000/practice/by-ages?ages=25,30,35
```

**Código del Controlador:**

```typescript
@Get('by-ages')
findUsersByAges(
  @Query('ages', new ParseArrayPipe({ items: Number, separator: ',' }))
  ages: number[],
) {
  return this.practiceService.findUsersByAges(ages);
}
```

**Código del Servicio:**

```typescript
findUsersByAges(ages: number[]) {
  return this.prisma.user.findMany({
    where: {
      age: { in: ages },
    },
  });
}
```

---

### 📂 **2.11 | Usuarios con edades NO en lista (notIn)**

---

- **Método del controlador:** `findUsersNotInAges()`
- **Endpoint:** `GET /practice/not-in-ages?ages=...`
- **Descripción:** Filtra usuarios cuya edad NO esté en la lista especificada

```bash
curl http://localhost:3000/practice/not-in-ages?ages=25,30,35
```

**Código del Controlador:**

```typescript
@Get('not-in-ages')
findUsersNotInAges(@Query('ages') ages: string) {
  const agesArray = ages.split(',').map((age) => parseInt(age, 10));
  return this.practiceService.findUsersNotInAges(agesArray);
}
```

**Código del Servicio:**

```typescript
findUsersNotInAges(ages: number[]) {
  return this.prisma.user.findMany({
    where: {
      age: { notIn: ages },
    },
  });
}
```

---

### 📂 **2.12 | Nombre contiene texto (contains)**

---

- **Método del controlador:** `findUsersByNameContains()`
- **Endpoint:** `GET /practice/name-contains/:term`
- **Descripción:** Búsqueda parcial de texto. Similar a `LIKE %term%` en SQL.

```bash
curl http://localhost:3000/practice/name-contains/Juan
```

**Código del Controlador:**

```typescript
@Get('name-contains/:term')
findUsersByNameContains(@Param('term') term: string) {
  return this.practiceService.findUsersByNameContains(term);
}
```

**Código del Servicio:**

```typescript
findUsersByNameContains(searchTerm: string) {
  return this.prisma.user.findMany({
    where: {
      name: { contains: searchTerm },
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" WHERE "name" LIKE '%Juan%';
```

**Resultado Esperado:**

```json
[
  { "id": 1, "name": "Juan Pérez" },
  { "id": 33, "name": "Roberto Jiménez" } // Contiene 'Jiménez' (juez...) no, 'Juan'
]
```

> [!TIP]
> Por defecto, `contains` en Prisma + SQLite es **case-insensitive**. En otros motores como PostgreSQL, depende de la colación o el uso de `mode: 'insensitive'`.

---

### 📂 **2.13 | Nombre comienza con (startsWith)**

---

- **Método del controlador:** `findUsersByNameStartsWith()`
- **Endpoint:** `GET /practice/name-starts-with/:prefix`
- **Descripción:** Filtra usuarios cuyo nombre comience con el prefijo especificado

```bash
curl http://localhost:3000/practice/name-starts-with/Maria
```

**Código del Controlador:**

```typescript
@Get('name-starts-with/:prefix')
findUsersByNameStartsWith(@Param('prefix') prefix: string) {
  return this.practiceService.findUsersByNameStartsWith(prefix);
}
```

**Código del Servicio:**

```typescript
findUsersByNameStartsWith(prefix: string) {
  return this.prisma.user.findMany({
    where: {
      name: { startsWith: prefix },
    },
  });
}
```

---

### 📂 **2.14 | Nombre termina con (endsWith)**

---

- **Método del controlador:** `findUsersByNameEndsWith()`
- **Endpoint:** `GET /practice/name-ends-with/:suffix`
- **Descripción:** Filtra usuarios cuyo nombre termine con el sufijo especificado

```bash
curl http://localhost:3000/practice/name-ends-with/ez
```

**Código del Controlador:**

```typescript
@Get('name-ends-with/:suffix')
findUsersByNameEndsWith(@Param('suffix') suffix: string) {
  return this.practiceService.findUsersByNameEndsWith(suffix);
}
```

**Código del Servicio:**

```typescript
findUsersByNameEndsWith(suffix: string) {
  return this.prisma.user.findMany({
    where: {
      name: { endsWith: suffix },
    },
  });
}
```

---

### 📂 **2.15 | Usuarios en rango de edades**

---

- **Método del controlador:** `findUsersByAgeRange()`
- **Endpoint:** `GET /practice/age-range?min=...&max=...`
- **Descripción:** Combina `gte` y `lte` para encontrar valores dentro de un intervalo numérico cerrado.

```bash
curl http://localhost:3000/practice/age-range?min=25&max=40
```

**Código del Controlador:**

```typescript
@Get('age-range')
findUsersByAgeRange(
  @Query('min', ParseIntPipe) minAge: number,
  @Query('max', ParseIntPipe) maxAge: number,
) {
  return this.practiceService.findUsersByAgeRange(minAge, maxAge);
}
```

**Código del Servicio:**

```typescript
findUsersByAgeRange(minAge: number, maxAge: number) {
  return this.prisma.user.findMany({
    where: {
      age: {
        gte: minAge,
        lte: maxAge,
      },
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" WHERE "age" >= 25 AND "age" <= 40;
```

---

### 📂 **2.16 | Usuarios creados recientemente**

---

- **Método del controlador:** `findUsersCreatedInLastDays()`
- **Endpoint:** `GET /practice/created-last-days/:days`
- **Descripción:** Filtra usuarios creados en los últimos N días

```bash
curl http://localhost:3000/practice/created-last-days/7
```

**Código del Controlador:**

```typescript
@Get('created-last-days/:days')
findUsersCreatedInLastDays(@Param('days', ParseIntPipe) days: number) {
  return this.practiceService.findUsersCreatedInLastDays(days);
}
```

**Código del Servicio:**

```typescript
findUsersCreatedInLastDays(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);

  return this.prisma.user.findMany({
    where: {
      createdAt: { gte: date },
    },
  });
}
```

---

### 📂 **2.17 | Rango de fechas**

---

- **Método del controlador:** `findUsersByDateRange()`
- **Endpoint:** `GET /practice/date-range?start=...&end=...`
- **Descripción:** Filtra usuarios creados entre dos fechas específicas
- **Parámetros:**
  - `start`: Fecha inicial (YYYY-MM-DD)
  - `end`: Fecha final (YYYY-MM-DD)

```bash
curl "http://localhost:3000/practice/date-range?start=2023-01-01&end=2023-12-31"
```

**Código del Controlador:**

```typescript
@Get('date-range')
findUsersByDateRange(
  @Query('start') start: string,
  @Query('end') end: string,
) {
  const startDate = new Date(start);
  const endDate = new Date(end);
  return this.practiceService.findUsersByDateRange(startDate, endDate);
}
```

**Código del Servicio:**

```typescript
findUsersByDateRange(startDate: Date, endDate: Date) {
  return this.prisma.user.findMany({
    where: {
      createdAt: {
        gte: startDate,
        lte: endDate,
      },
    },
  });
}
```

---

### 📂 **2.18 | Estadísticas de usuario**

---

- **Método del controlador:** `findUserStats()`
- **Endpoint:** `GET /practice/stats/user-summary`
- **Descripción:** Retorna estadísticas globales (total, activos, inactivos)
- **Concepto:** Múltiples queries en una sola operación

```bash
curl http://localhost:3000/practice/stats/user-summary
```

**Código del Controlador:**

```typescript
@Get('stats/user-summary')
findUserStats() {
  return this.practiceService.findUserStats();
}
```

**Código del Servicio:**

```typescript
async findUserStats() {
  const total = await this.prisma.user.count();
  const active = await this.prisma.user.count({
    where: { isActive: true },
  });
  const inactive = await this.prisma.user.count({
    where: { isActive: false },
  });

  return { total, active, inactive };
}
```

> [!NOTE]
> **JavaScript Tip: Object Shorthand Properties**
> En el retorno `{ total, active, inactive }`, JavaScript automáticamente usa el nombre de la variable como la clave del objeto. Es equivalente a escribir `{ total: total, active: active, inactive: inactive }`. ¡Esto hace que el código sea mucho más limpio!

---

## NIVEL 3 - OPERADORES LÓGICOS

**Sinopsis:** Construcción de filtros avanzados mediante la combinación de múltiples condiciones.

**Objetivos de aprendizaje:**

- Diferenciar entre la intersección (AND) y la unión (OR) de conjuntos de datos.
- Utilizar la negación (NOT) para excluir registros específicos.
- Implementar anidamiento de operadores para consultas de alta complejidad.

**Métodos a enfocar:**

- `AND`
- `OR`
- `NOT`

---

### 📂 **3.1 | AND implícito - Activos mayores de 30**

---

- **Método del controlador:** `findActiveUsersOlderThan30()`
- **Endpoint:** `GET /practice/active-older-30`
- **Descripción:** Demuestra la intersección automática al definir múltiples criterios en un objeto `where`.

```bash
curl http://localhost:3000/practice/active-older-30
```

**Código del Controlador:**

```typescript
@Get('active-older-30')
findActiveUsersOlderThan30() {
  return this.practiceService.findActiveUsersOlderThan30();
}
```

**Código del Servicio:**

```typescript
findActiveUsersOlderThan30() {
  return this.prisma.user.findMany({
    where: {
      isActive: true,
      age: { gt: 30 },
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" WHERE "isActive" = 1 AND "age" > 30;
```

**Resultado Esperado:**

```json
[
  { "name": "María González", "age": 34, "isActive": true },
  { "name": "Luis García", "age": 31, "isActive": true },
  { "name": "Miguel Fernández", "age": 38, "isActive": false } -- Espera, 3.1 esactivos
]
```

---

### 📂 **3.2 | AND explícito**

---

- **Método del controlador:** `findActiveUsersOlderThan30Explicit()`
- **Endpoint:** `GET /practice/active-older-explicit`
- **Descripción:** Realiza la misma operación que el nivel anterior pero utilizando el operador `AND` de forma manual.
- **Concepto:** Agrupamiento explícito de condiciones obligatorias.

```bash
curl http://localhost:3000/practice/active-older-explicit
```

**Código del Controlador:**

```typescript
@Get('active-older-explicit')
findActiveUsersOlderThan30Explicit() {
  return this.practiceService.findActiveUsersOlderThan30Explicit();
}
```

**Código del Servicio:**

```typescript
findActiveUsersOlderThan30Explicit() {
  return this.prisma.user.findMany({
    where: {
      AND: [{ isActive: true }, { age: { gt: 30 } }],
    },
  });
}
```

---

### 📂 **3.3 | OR - Jóvenes o mayores**

---

- **Método del controlador:** `findUsersYoungOrOld()`
- **Endpoint:** `GET /practice/young-or-old`
- **Descripción:** Utiliza la unión de conjuntos para traer registros que cumplan al menos una de las condiciones dadas.

```bash
curl http://localhost:3000/practice/young-or-old
```

**Código del Controlador:**

```typescript
@Get('young-or-old')
findUsersYoungOrOld() {
  return this.practiceService.findUsersYoungOrOld();
}
```

**Código del Servicio:**

```typescript
findUsersYoungOrOld() {
  return this.prisma.user.findMany({
    where: {
      OR: [{ age: { lt: 25 } }, { age: { gt: 40 } }],
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" WHERE "age" < 25 OR "age" > 50;
```

---

### 💡 Desafíos Extra - Nivel 3

1. **De Morgan en Prisma**: ¿Cómo escribirías "No (Activo Y mayor de 30)" usando el operador `NOT` de Prisma?
2. **Prioridad de Operadores**: Investiga cómo Prisma maneja la prioridad cuando mezclas `AND` y `OR` en el mismo nivel del objeto `where`.
3. **El AND implícito**: ¿Cuán profundo puedes anidar objetos antes de que el AND implícito deje de ser legible? Prueba a refinar el endpoint `3.8`.

---

### 📂 **3.4 | OR con múltiples campos**

---

- **Método del controlador:** `findActiveOrSenior()`
- **Endpoint:** `GET /practice/active-or-senior`
- **Descripción:** Filtra usuarios activos O con edad mayor a 50

```bash
curl http://localhost:3000/practice/active-or-senior
```

**Código del Controlador:**

```typescript
@Get('active-or-senior')
findActiveOrSenior() {
  return this.practiceService.findActiveOrSenior();
}
```

**Código del Servicio:**

```typescript
findActiveOrSenior() {
  return this.prisma.user.findMany({
    where: {
      OR: [{ isActive: true }, { age: { gt: 50 } }],
    },
  });
}
```

---

### 📂 **3.5 | NOT - Usuarios inactivos**

---

- **Método del controlador:** `findInactiveUsers()`
- **Endpoint:** `GET /practice/inactive`
- **Descripción:** Invierte el resultado de un filtro. Útil para expresar "todo excepto esto".

```bash
curl http://localhost:3000/practice/inactive
```

**Código del Controlador:**

```typescript
@Get('inactive')
findInactiveUsers() {
  return this.practiceService.findInactiveUsers();
}
```

**Código del Servicio:**

```typescript
findInactiveUsers() {
  return this.prisma.user.findMany({
    where: {
      NOT: {
        isActive: true,
      },
    },
  });
}
```

---

### 📂 **3.6 | NOT con múltiples condiciones**

---

- **Método del controlador:** `findNotYoungUsers()`
- **Endpoint:** `GET /practice/not-young`
- **Descripción:** Filtra usuarios que NO son menores de 25 años

```bash
curl http://localhost:3000/practice/not-young
```

**Código del Controlador:**

```typescript
@Get('not-young')
findNotYoungUsers() {
  return this.practiceService.findNotYoungUsers();
}
```

**Código del Servicio:**

```typescript
findNotYoungUsers() {
  return this.prisma.user.findMany({
    where: {
      NOT: {
        age: { lt: 25 },
      },
    },
  });
}
```

---

### 📂 **3.7 | Combinación AND + OR**

---

- **Método del controlador:** `findActiveUsersYoungOrOld()`
- **Endpoint:** `GET /practice/active-young-or-old`
- **Descripción:** Filtra usuarios activos que sean jóvenes (<25) O mayores (>40)

```bash
curl http://localhost:3000/practice/active-young-or-old
```

**Código del Controlador:**

```typescript
@Get('active-young-or-old')
findActiveUsersYoungOrOld() {
  return this.practiceService.findActiveUsersYoungOrOld();
}
```

**Código del Servicio:**

```typescript
findActiveUsersYoungOrOld() {
  return this.prisma.user.findMany({
    where: {
      AND: [
        { isActive: true },
        {
          OR: [{ age: { lt: 25 } }, { age: { gt: 40 } }],
        },
      ],
    },
  });
}
```

---

### 📂 **3.8 | Combinación compleja: AND + OR + NOT**

---

- **Método del controlador:** `findComplexCombination()`
- **Endpoint:** `GET /practice/complex-combination`
- **Descripción:** Filtra usuarios activos, con edad entre 20 y 50, pero NO llamados "Admin"

```bash
curl http://localhost:3000/practice/complex-combination
```

**Código del Controlador:**

```typescript
@Get('complex-combination')
findComplexCombination() {
  return this.practiceService.findComplexCombination();
}
```

**Código del Servicio:**

```typescript
findComplexCombination() {
  return this.prisma.user.findMany({
    where: {
      AND: [
        { isActive: true },
        { age: { gte: 20, lte: 50 } },
        {
          NOT: {
            name: { contains: 'Admin' },
          },
        },
      ],
    },
  });
}
```

---

### 📂 **3.9 | Múltiples OR anidados**

---

- **Método del controlador:** `findMultipleOrConditions()`
- **Endpoint:** `GET /practice/multiple-or`
- **Descripción:** Filtra usuarios que cumplan cualquiera de estas condiciones: edad <20, edad >50, o sin nombre

```bash
curl http://localhost:3000/practice/multiple-or
```

**Código del Controlador:**

```typescript
@Get('multiple-or')
findMultipleOrConditions() {
  return this.practiceService.findMultipleOrConditions();
}
```

**Código del Servicio:**

```typescript
findMultipleOrConditions() {
  return this.prisma.user.findMany({
    where: {
      OR: [{ age: { lt: 20 } }, { age: { gt: 50 } }, { name: null }],
    },
  });
}
```

---

### 📂 **3.10 | Condiciones con campos opcionales**

---

- **Método del controlador:** `findActiveWithSpecificOrNoAge()`
- **Endpoint:** `GET /practice/active-specific-age/:targetAge`
- **Descripción:** Filtra usuarios activos Y (con edad específica O sin edad definida)

```bash
curl http://localhost:3000/practice/active-specific-age/30
```

**Código del Controlador:**

```typescript
@Get('active-specific-age/:targetAge')
findActiveWithSpecificOrNoAge(
  @Param('targetAge', ParseIntPipe) targetAge: number,
) {
  return this.practiceService.findActiveWithSpecificOrNoAge(targetAge);
}
```

**Código del Servicio:**

```typescript
findActiveWithSpecificOrNoAge(targetAge: number) {
  return this.prisma.user.findMany({
    where: {
      isActive: true,
      OR: [{ age: targetAge }, { age: null }],
    },
  });
}
```

---

### 📂 **3.11 | Búsqueda flexible por nombre O email**

---

- **Método del controlador:** `searchUsers()`
- **Endpoint:** `GET /practice/search/:term`
- **Descripción:** Busca usuarios donde el término aparezca en nombre O email

```bash
curl http://localhost:3000/practice/search/test
```

**Código del Controlador:**

```typescript
@Get('search/:term')
searchUsers(@Param('term') term: string) {
  return this.practiceService.searchUsers(term);
}
```

**Código del Servicio:**

```typescript
searchUsers(searchTerm: string) {
  return this.prisma.user.findMany({
    where: {
      OR: [
        { name: { contains: searchTerm } },
        { email: { contains: searchTerm } },
      ],
    },
  });
}
```

---

### 📂 **3.12 | Exclusión múltiple con NOT + OR**

---

- **Método del controlador:** `findUsersExcludingInactiveAndMinors()`
- **Endpoint:** `GET /practice/exclude-inactive-minors`
- **Descripción:** Filtra usuarios que NO sean inactivos NI menores de 18

```bash
curl http://localhost:3000/practice/exclude-inactive-minors
```

**Código del Controlador:**

```typescript
@Get('exclude-inactive-minors')
findUsersExcludingInactiveAndMinors() {
  return this.practiceService.findUsersExcludingInactiveAndMinors();
}
```

**Código del Servicio:**

```typescript
findUsersExcludingInactiveAndMinors() {
  return this.prisma.user.findMany({
    where: {
      NOT: {
        OR: [{ isActive: false }, { age: { lt: 18 } }],
      },
    },
  });
}
```

---

### 📂 **3.13 | Filtro dinámico con condiciones opcionales**

---

- **Método del controlador:** `findUsersWithOptionalFilters()`
- **Endpoint:** `GET /practice/dynamic-filters`
- **Descripción:** Aplica filtros opcionales según los query params proporcionados
- **Parámetros opcionales:**
  - `isActive`: true/false
  - `minAge`: edad mínima
  - `maxAge`: edad máxima
  - `searchName`: búsqueda en nombre

```bash
curl "http://localhost:3000/practice/dynamic-filters?isActive=true&minAge=25&maxAge=40&searchName=Juan"
```

**Código del Controlador:**

```typescript
@Get('dynamic-filters')
findUsersWithOptionalFilters(
  @Query('isActive') isActive?: string,
  @Query('minAge') minAge?: string,
  @Query('maxAge') maxAge?: string,
  @Query('searchName') searchName?: string,
) {
  return this.practiceService.findUsersWithOptionalFilters({
    isActive: isActive === 'true' ? true : isActive === 'false' ? false : undefined,
    minAge: minAge ? parseInt(minAge, 10) : undefined,
    maxAge: maxAge ? parseInt(maxAge, 10) : undefined,
    searchName,
  });
}
```

**Código del Servicio:**

```typescript
async findUsersWithOptionalFilters(filters: {
  isActive?: boolean;
  minAge?: number;
  maxAge?: number;
  searchName?: string;
}) {
  const where: any = {};

  if (filters.isActive !== undefined) {
    where.isActive = filters.isActive;
  }

  if (filters.minAge !== undefined || filters.maxAge !== undefined) {
    where.age = {};
    if (filters.minAge !== undefined) {
      where.age.gte = filters.minAge;
    }
    if (filters.maxAge !== undefined) {
      where.age.lte = filters.maxAge;
    }
  }

  if (filters.searchName) {
    where.name = {
      contains: filters.searchName,
    };
  }

  return this.prisma.user.findMany({ where });
}
```

---

### 📂 **3.14 | Combinación avanzada con múltiples niveles**

---

- **Método del controlador:** `findComplexMultiLevel()`
- **Endpoint:** `GET /practice/complex-multi-level`
- **Descripción:** Filtra usuarios con lógica compleja: (Activo Y mayor de 25) O (Inactivo Y mayor de 40)

```bash
curl http://localhost:3000/practice/complex-multi-level
```

**Código del Controlador:**

```typescript
@Get('complex-multi-level')
findComplexMultiLevel() {
  return this.practiceService.findComplexMultiLevel();
}
```

**Código del Servicio:**

```typescript
findComplexMultiLevel() {
  return this.prisma.user.findMany({
    where: {
      OR: [
        {
          AND: [{ isActive: true }, { age: { gt: 25 } }],
        },
        {
          AND: [{ isActive: false }, { age: { gt: 40 } }],
        },
      ],
    },
  });
}
```

---

## NIVEL 4 - ORDENAMIENTO

**Sinopsis:** Organización de los resultados de la consulta de forma ascendente o descendente.

**Objetivos de aprendizaje:**

- Ordenar registros por uno o varios campos.
- Gestionar el ordenamiento de valores nulos (NULLS LAST).
- Implementar ordenamiento dinámico basado en parámetros de entrada.

**Métodos a enfocar:**

- `orderBy`

---

### 📂 **4.1 | Ordenar por edad ascendente**

---

- **Método del controlador:** `findAllOrderedByAgeAsc()`
- **Endpoint:** `GET /practice/ordered/age-asc`
- **Descripción:** Organiza los registros de menor a mayor valor numérico en el campo de edad.

```bash
curl http://localhost:3000/practice/ordered/age-asc
```

**Código del Controlador:**

```typescript
@Get('ordered/age-asc')
findAllOrderedByAgeAsc() {
  return this.practiceService.findAllOrderedByAgeAsc();
}
```

**Código del Servicio:**

```typescript
findAllOrderedByAgeAsc() {
  return this.prisma.user.findMany({
    orderBy: {
      age: 'asc',
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" ORDER BY "age" ASC;
```

**Resultado Esperado:**

```json
[
  { "name": "Roberto Jiménez", "age": 18 },
  { "name": "Carmen Morales", "age": 21 },
  { "name": "usuario1@email.com", "age": 22 },
  ...
]
```

---

### 📂 **4.2 | Ordenar por edad descendente**

---

- **Método del controlador:** `findAllOrderedByAgeDesc()`
- **Endpoint:** `GET /practice/ordered/age-desc`
- **Descripción:** Retorna usuarios ordenados por edad de mayor a menor

```bash
curl http://localhost:3000/practice/ordered/age-desc
```

**Código del Controlador:**

```typescript
@Get('ordered/age-desc')
findAllOrderedByAgeDesc() {
  return this.practiceService.findAllOrderedByAgeDesc();
}
```

**Código del Servicio:**

```typescript
findAllOrderedByAgeDesc() {
  return this.prisma.user.findMany({
    orderBy: {
      age: 'desc',
    },
  });
}
```

---

### 📂 **4.3 | Ordenar por nombre alfabéticamente**

---

- **Método del controlador:** `findAllOrderedByName()`
- **Endpoint:** `GET /practice/ordered/name`
- **Descripción:** Retorna usuarios ordenados por nombre en orden alfabético

```bash
curl http://localhost:3000/practice/ordered/name
```

**Código del Controlador:**

```typescript
@Get('ordered/name')
findAllOrderedByName() {
  return this.practiceService.findAllOrderedByName();
}
```

**Código del Servicio:**

```typescript
findAllOrderedByName() {
  return this.prisma.user.findMany({
    orderBy: {
      name: 'asc',
    },
  });
}
```

---

### 📂 **4.4 | Ordenar por fecha de creación (más recientes primero)**

---

- **Método del controlador:** `findAllOrderedByNewest()`
- **Endpoint:** `GET /practice/ordered/newest`
- **Descripción:** Clasifica por marcas temporales de forma descendente para mostrar lo más reciente al inicio.

```bash
curl http://localhost:3000/practice/ordered/newest
```

**Código del Controlador:**

```typescript
@Get('ordered/newest')
findAllOrderedByNewest() {
  return this.practiceService.findAllOrderedByNewest();
}
```

**Código del Servicio:**

```typescript
findAllOrderedByNewest() {
  return this.prisma.user.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });
}
```

---

### 📂 **4.5 | Ordenar por fecha de creación (más antiguos primero)**

---

- **Método del controlador:** `findAllOrderedByOldest()`
- **Endpoint:** `GET /practice/ordered/oldest`
- **Descripción:** Retorna usuarios ordenados por fecha de creación, más antiguos primero

```bash
curl http://localhost:3000/practice/ordered/oldest
```

**Código del Controlador:**

```typescript
@Get('ordered/oldest')
findAllOrderedByOldest() {
  return this.practiceService.findAllOrderedByOldest();
}
```

**Código del Servicio:**

```typescript
findAllOrderedByOldest() {
  return this.prisma.user.findMany({
    orderBy: {
      createdAt: 'asc',
    },
  });
}
```

---

### 📂 **4.6 | Ordenamiento múltiple (activo y edad)**

---

- **Método del controlador:** `findAllOrderedByActiveAndAge()`
- **Endpoint:** `GET /practice/ordered/active-and-age`
- **Descripción:** Demuestra la precedencia de ordenamiento: si hay empates en el estado activo, se desglosa por edad.

```bash
curl http://localhost:3000/practice/ordered/active-and-age
```

**Código del Controlador:**

```typescript
@Get('ordered/active-and-age')
findAllOrderedByActiveAndAge() {
  return this.practiceService.findAllOrderedByActiveAndAge();
}
```

**Código del Servicio:**

```typescript
findAllOrderedByActiveAndAge() {
  return this.prisma.user.findMany({
    orderBy: [
      { isActive: 'desc' }, // Primero activos (true antes que false)
      { age: 'asc' }, // Luego por edad ascendente
    ],
  });
}
```

---

### 📂 **4.7 | Ordenamiento múltiple complejo**

---

- **Método del controlador:** `findAllOrderedMultiple()`
- **Endpoint:** `GET /practice/ordered/multiple`
- **Descripción:** Retorna usuarios ordenados por activo, edad y nombre

```bash
curl http://localhost:3000/practice/ordered/multiple
```

**Código del Controlador:**

```typescript
@Get('ordered/multiple')
findAllOrderedMultiple() {
  return this.practiceService.findAllOrderedMultiple();
}
```

**Código del Servicio:**

```typescript
findAllOrderedMultiple() {
  return this.prisma.user.findMany({
    orderBy: [{ isActive: 'desc' }, { age: 'desc' }, { name: 'asc' }],
  });
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" ORDER BY "isActive" DESC, "age" DESC, "name" ASC;
```

---

### 💡 Desafíos Extra - Nivel 4

1. **Ordenando por Nulos**: ¿Qué pasa con los usuarios que no tienen edad (`age: null`) cuando ordenas por edad? Investiga `nullsFirst` y `nullsLast` en la documentación de Prisma.
2. **Múltiples Criterios**: Intenta modificar el endpoint `4.2` para que si dos personas tienen la misma edad, se ordenen alfabéticamente por nombre.
3. **Performance**: ¿Sabías que ordenar por campos que no tienen un índice (`index`) puede ser lento en tablas grandes? Considera qué campos de `User` deberían estar indexados.

---

### 📂 **4.8 | Ordenamiento con filtros (activos por edad)**

---

- **Método del controlador:** `findActiveUsersOrderedByAge()`
- **Endpoint:** `GET /practice/ordered/active-by-age`
- **Descripción:** Retorna usuarios activos ordenados por edad

```bash
curl http://localhost:3000/practice/ordered/active-by-age
```

**Código del Controlador:**

```typescript
@Get('ordered/active-by-age')
findActiveUsersOrderedByAge() {
  return this.practiceService.findActiveUsersOrderedByAge();
}
```

**Código del Servicio:**

```typescript
findActiveUsersOrderedByAge() {
  return this.prisma.user.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      age: 'asc',
    },
  });
}
```

---

### 📂 **4.9 | Ordenamiento con múltiples filtros**

---

- **Método del controlador:** `findFilteredAndOrdered()`
- **Endpoint:** `GET /practice/ordered/filtered-asc`
- **Descripción:** Combina la segmentación geográfica/demográfica (where) con la presentación ordenada (orderBy).
- **Concepto:** Combinar `where` con `orderBy`

```bash
curl http://localhost:3000/practice/ordered/filtered-asc
```

**Código del Controlador:**

```typescript
@Get('ordered/filtered-asc')
findFilteredAndOrdered() {
  return this.practiceService.findFilteredAndOrdered();
}
```

**Código del Servicio:**

```typescript
findFilteredAndOrdered() {
  return this.prisma.user.findMany({
    where: {
      isActive: true,
      age: { gte: 25 },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}
```

---

### 📂 **4.10 | Manejar valores NULL en ordenamiento**

---

- **Método del controlador:** `findAllOrderedByAgeNullsLast()`
- **Endpoint:** `GET /practice/ordered/age-nulls-last`
- **Descripción:** Ordenar por edad ascendente, poniendo los nulos al final
- **Concepto:** Comportamiento predeterminado de Prisma con NULLs

```bash
curl http://localhost:3000/practice/ordered/age-nulls-last
```

**Código del Controlador:**

```typescript
@Get('ordered/age-nulls-last')
findAllOrderedByAgeNullsLast() {
  return this.practiceService.findAllOrderedByAgeNullsLast();
}
```

**Código del Servicio:**

```typescript
findAllOrderedByAgeNullsLast() {
  return this.prisma.user.findMany({
    orderBy: {
      age: 'asc', // NULL aparecerán al final
    },
  });
}
```

---

### 📂 **4.11 | Ordenamiento dinámico**

---

- **Método del controlador:** `findAllWithDynamicOrder()`
- **Endpoint:** `GET /practice/ordered/dynamic`
- **Descripción:** Permite ordenar dinámicamente por campo y dirección
- **Parámetros:**
  - `field`: name | age | createdAt | email
  - `direction`: asc | desc (default: asc)

```bash
curl "http://localhost:3000/practice/ordered/dynamic?field=age&direction=desc"
```

**Código del Controlador:**

```typescript
@Get('ordered/dynamic')
findAllWithDynamicOrder(
  @Query('field') field: 'name' | 'age' | 'createdAt' | 'email',
  @Query('direction') direction: 'asc' | 'desc' = 'asc',
) {
  return this.practiceService.findAllWithDynamicOrder(field, direction);
}
```

**Código del Servicio:**

```typescript
findAllWithDynamicOrder(
  field: 'name' | 'age' | 'createdAt' | 'email',
  direction: 'asc' | 'desc' = 'asc',
) {
  return this.prisma.user.findMany({
    orderBy: {
      [field]: direction,
    },
  });
}
```

---

### 📂 **4.12 | Ordenamiento con selección de campos**

---

- **Método del controlador:** `findNamesOrderedByAge()`
- **Endpoint:** `GET /practice/ordered/names-only`
- **Descripción:** Retorna solo id, nombre y edad, ordenado por edad ascendente
- **Concepto:** `orderBy` junto con `select`

```bash
curl http://localhost:3000/practice/ordered/names-only
```

**Código del Controlador:**

```typescript
@Get('ordered/names-only')
findNamesOrderedByAge() {
  return this.practiceService.findNamesOrderedByAge();
}
```

**Código del Servicio:**

```typescript
findNamesOrderedByAge() {
  return this.prisma.user.findMany({
    select: {
      id: true,
      name: true,
      age: true,
    },
    orderBy: {
      age: 'asc',
    },
  });
}
```

---

## NIVEL 5 - PAGINACIÓN

**Sinopsis:** Segmentación de conjuntos de datos para mejorar el rendimiento y la experiencia de usuario.

**Objetivos de aprendizaje:**

- Implementar paginación basada en desplazamiento (`skip` / `take`).
- Calcular dinámicamente el salto de registros basado en la página actual.
- Entender la importancia del ordenamiento determinista al paginar.

**Métodos a enfocar:**

- `skip`
- `take`

---

### 📂 **5.1 | Limitar resultados (take)**

---

- **Método del controlador:** `findFirst5Users()`
- **Endpoint:** `GET /practice/paginated/first-5`
- **Descripción:** Restringe el número de registros devueltos por la consulta. Equivalente a `LIMIT` en SQL.

```bash
curl http://localhost:3000/practice/paginated/first-5
```

**Código del Controlador:**

```typescript
@Get('paginated/first-5')
findFirst5Users() {
  return this.practiceService.findFirst5Users();
}
```

**Código del Servicio:**

```typescript
findFirst5Users() {
  return this.prisma.user.findMany({
    take: 5,
  });
}
```

---

### 📂 **5.2 | Saltar primeros 10 usuarios (skip)**

---

- **Método del controlador:** `findUsersSkipping10()`
- **Endpoint:** `GET /practice/paginated/skip-10`
- **Descripción:** Salta los primeros 10 usuarios y retorna el resto

```bash
curl http://localhost:3000/practice/paginated/skip-10
```

**Código del Controlador:**

```typescript
@Get('paginated/skip-10')
findUsersSkipping10() {
  return this.practiceService.findUsersSkipping10();
}
```

**Código del Servicio:**

```typescript
findUsersSkipping10() {
  return this.prisma.user.findMany({
    skip: 10,
  });
}
```

---

### 📂 **5.3 | Paginación básica (skip + take)**

---

- **Método del controlador:** `findUsersPage2()`
- **Endpoint:** `GET /practice/paginated/page-2`
- **Descripción:** Combina el salto de registros con el límite para obtener una 'ventana' específica de datos.
- **Concepto:** Aproximación manual a la página N.

```bash
curl http://localhost:3000/practice/paginated/page-2
```

**Código del Controlador:**

```typescript
@Get('paginated/page-2')
findUsersPage2() {
  return this.practiceService.findUsersPage2();
}
```

**Código del Servicio:**

```typescript
findUsersPage2() {
  return this.prisma.user.findMany({
    skip: 5,
    take: 10,
  });
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" LIMIT 5 OFFSET 5;
```

**Resultado Esperado:**
Los usuarios con ID del 6 al 10 (según el orden por defecto del motor).

---

### 📂 **5.4 | Paginación básica (skip + take)**

---

- **Método del controlador:** `findUsersByPage()`
- **Endpoint:** `GET /practice/paginated/page`
- **Descripción:** Retorna una página específica de usuarios
- **Parámetros:**
  - `page`: número de página (1-based)
  - `pageSize`: tamaño de página

```bash
curl "http://localhost:3000/practice/paginated/page?page=2&pageSize=10"
```

**Código del Controlador:**

```typescript
@Get('paginated/page')
findUsersByPage(
  @Query('page', ParseIntPipe) page: number,
  @Query('pageSize', ParseIntPipe) pageSize: number,
) {
  return this.practiceService.findUsersByPage(page, pageSize);
}
```

**Código del Servicio:**

```typescript
findUsersByPage(page: number, pageSize: number) {
  const skip = (page - 1) * pageSize;

  return this.prisma.user.findMany({
    skip: skip,
    take: pageSize,
  });
}
```

---

### 📂 **5.5 | Paginación con ordenamiento**

---

- **Método del controlador:** `findUsersByPageOrdered()`
- **Endpoint:** `GET /practice/paginated/page-ordered`
- **Descripción:** Retorna una página de usuarios ordenados por edad
- **Parámetros:**
  - `page`: número de página
  - `pageSize`: tamaño de página

```bash
curl "http://localhost:3000/practice/paginated/page-ordered?page=2&pageSize=10"
```

**Código del Controlador:**

```typescript
@Get('paginated/page-ordered')
findUsersByPageOrdered(
  @Query('page', ParseIntPipe) page: number,
  @Query('pageSize', ParseIntPipe) pageSize: number,
) {
  return this.practiceService.findUsersByPageOrdered(page, pageSize);
}
```

**Código del Servicio:**

```typescript
findUsersByPageOrdered(page: number, pageSize: number) {
  const skip = (page - 1) * pageSize;

  return this.prisma.user.findMany({
    skip: skip,
    take: pageSize,
    orderBy: {
      age: 'asc',
    },
  });
}
```

---

### 📂 **5.6 | Paginación con filtros (solo activos)**

---

- **Método del controlador:** `findActiveUsersPaginated()`
- **Endpoint:** `GET /practice/paginated/active`
- **Descripción:** Retorna una página de usuarios activos
- **Parámetros:**
  - `page`: número de página
  - `pageSize`: tamaño de página

```bash
curl "http://localhost:3000/practice/paginated/active?page=1&pageSize=10"
```

**Código del Controlador:**

```typescript
@Get('paginated/active')
findActiveUsersPaginated(
  @Query('page', ParseIntPipe) page: number,
  @Query('pageSize', ParseIntPipe) pageSize: number,
) {
  return this.practiceService.findActiveUsersPaginated(page, pageSize);
}
```

**Código del Servicio:**

```typescript
findActiveUsersPaginated(page: number, pageSize: number) {
  const skip = (page - 1) * pageSize;

  return this.prisma.user.findMany({
    where: {
      isActive: true,
    },
    skip: skip,
    take: pageSize,
    orderBy: {
      createdAt: 'desc',
    },
  });
}
```

---

### 📂 **5.7 | Paginación con metadata completa**

---

- **Método del controlador:** `findUsersPaginatedWithMeta()`
- **Endpoint:** `GET /practice/paginated/with-meta`
- **Descripción:** Retorna usuarios con metadata de paginación (total, páginas, etc.)
- **Parámetros:**
  - `page`: número de página
  - `pageSize`: tamaño de página

```bash
curl "http://localhost:3000/practice/paginated/with-meta?page=1&pageSize=10"
```

**Código del Controlador:**

```typescript
@Get('paginated/with-meta')
findUsersPaginatedWithMeta(
  @Query('page', ParseIntPipe) page: number,
  @Query('pageSize', ParseIntPipe) pageSize: number,
) {
  return this.practiceService.findUsersPaginatedWithMeta(page, pageSize);
}
```

**Código del Servicio:**

```typescript
async findUsersPaginatedWithMeta(page: number, pageSize: number) {
  const skip = (page - 1) * pageSize;

  // Consulta paralela: obtener datos y contar total
  const [users, total] = await Promise.all([
    this.prisma.user.findMany({
      skip: skip,
      take: pageSize,
      orderBy: {
        createdAt: 'desc',
      },
    }),
    this.prisma.user.count(),
  ]);

  const totalPages = Math.ceil(total / pageSize);
  const hasNextPage = page < totalPages;
  const hasPreviousPage = page > 1;

  return {
    data: users,
    meta: {
      total,
      page,
      pageSize,
      totalPages,
      hasNextPage,
      hasPreviousPage,
    },
  };
}
```

---

### 📂 **5.8 | Paginación filtrada con metadata**

---

- **Método del controlador:** `findFilteredUsersPaginated()`
- **Endpoint:** `GET /practice/paginated/filtered`
- **Descripción:** Retorna una página de usuarios filtrados con metadata
- **Parámetros:**
  - `page`: número de página
  - `pageSize`: tamaño de página
  - `isActive`: true/false (opcional)
  - `minAge`: edad mínima (opcional)
  - `maxAge`: edad máxima (opcional)

```bash
curl "http://localhost:3000/practice/paginated/filtered?page=1&pageSize=10&isActive=true&minAge=20"
```

**Código del Controlador:**

```typescript
@Get('paginated/filtered')
findFilteredUsersPaginated(
  @Query('page', ParseIntPipe) page: number,
  @Query('pageSize', ParseIntPipe) pageSize: number,
  @Query('isActive') isActive?: string,
  @Query('minAge') minAge?: string,
  @Query('maxAge') maxAge?: string,
) {
  const filters: any = {};
  if (isActive !== undefined) {
    filters.isActive = isActive === 'true';
  }
  if (minAge) {
    filters.minAge = parseInt(minAge, 10);
  }
  if (maxAge) {
    filters.maxAge = parseInt(maxAge, 10);
  }

  return this.practiceService.findFilteredUsersPaginated(
    page,
    pageSize,
    filters,
  );
}
```

**Código del Servicio:**

```typescript
async findFilteredUsersPaginated(
  page: number,
  pageSize: number,
  filters?: {
    isActive?: boolean;
    minAge?: number;
    maxAge?: number;
  },
) {
  const skip = (page - 1) * pageSize;

  // Construir where dinámicamente
  const where: any = {};
  if (filters?.isActive !== undefined) {
    where.isActive = filters.isActive;
  }
  if (filters?.minAge !== undefined || filters?.maxAge !== undefined) {
    where.age = {};
    if (filters.minAge !== undefined) {
      where.age.gte = filters.minAge;
    }
    if (filters.maxAge !== undefined) {
      where.age.lte = filters.maxAge;
    }
  }

  const [users, total] = await Promise.all([
    this.prisma.user.findMany({
      where,
      skip: skip,
      take: pageSize,
      orderBy: {
        createdAt: 'desc',
      },
    }),
    this.prisma.user.count({ where }),
  ]);

  return {
    data: users,
    meta: {
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
  };
}
```

---

### 📂 **5.9 | Cursor pagination básica**

---

- **Método del controlador:** `findUsersAfterCursor()`
- **Endpoint:** `GET /practice/paginated/cursor?cursor=...&take=...`
- **Descripción:** Obtiene registros después de un cursor específico (más eficiente para grandes datasets)

```bash
curl "http://localhost:3000/practice/paginated/cursor?cursor=10&take=5"
```

**Código del Controlador:**

```typescript
@Get('paginated/cursor')
findUsersAfterCursor(
  @Query('cursor', ParseIntPipe) cursorId: number,
  @Query('take', ParseIntPipe) take: number = 10,
) {
  return this.practiceService.findUsersAfterCursor(cursorId, take);
}
```

**Código del Servicio:**

```typescript
findUsersAfterCursor(cursorId: number, take: number = 10) {
  return this.prisma.user.findMany({
    take: take,
    skip: 1, // Saltar el cursor mismo
    cursor: {
      id: cursorId,
    },
    orderBy: {
      id: 'asc',
    },
  });
}
```

---

### 📂 **5.10 | Cursor pagination completa**

---

- **Método del controlador:** `findUsersCursorPaginated()`
- **Endpoint:** `GET /practice/paginated/cursor-complete?cursor=...&take=...`
- **Descripción:** Paginación por cursor con metadata del siguiente cursor

```bash
curl "http://localhost:3000/practice/paginated/cursor-complete?cursor=10&take=5"
```

**Código del Controlador:**

```typescript
@Get('paginated/cursor-complete')
findUsersCursorPaginated(
  @Query('cursor') cursor?: string,
  @Query('take', ParseIntPipe) take: number = 10,
) {
  const cursorId = cursor ? parseInt(cursor, 10) : undefined;
  return this.practiceService.findUsersCursorPaginated(cursorId, take);
}
```

**Código del Servicio:**

```typescript
async findUsersCursorPaginated(cursorId?: number, take: number = 10) {
  const users = await this.prisma.user.findMany({
    take: take + 1, // Traer uno extra para saber si hay más
    ...(cursorId && {
      skip: 1,
      cursor: {
        id: cursorId,
      },
    }),
    orderBy: {
      id: 'asc',
    },
  });

  const hasNextPage = users.length > take;
  const data = hasNextPage ? users.slice(0, -1) : users;
  const nextCursor = hasNextPage ? data[data.length - 1].id : null;

  return {
    data,
    meta: {
      nextCursor,
      hasNextPage,
    },
  };
}
```

---

### 📂 **5.11 | Obtener rango específico**

---

- **Método del controlador:** `findUsersInRange()`
- **Endpoint:** `GET /practice/paginated/range?from=...&to=...`
- **Descripción:** Obtiene un rango específico de registros (ej. 20 al 30)

```bash
curl "http://localhost:3000/practice/paginated/range?from=20&to=30"
```

**Código del Controlador:**

```typescript
@Get('paginated/range')
findUsersInRange(
  @Query('from', ParseIntPipe) from: number,
  @Query('to', ParseIntPipe) to: number,
) {
  return this.practiceService.findUsersInRange(from, to);
}
```

**Código del Servicio:**

```typescript
findUsersInRange(from: number, to: number) {
  const skip = from - 1;
  const take = to - from + 1;

  return this.prisma.user.findMany({
    skip: skip,
    take: take,
    orderBy: {
      id: 'asc',
    },
  });
}
```

---

### 📂 **5.12 | Últimos N usuarios**

---

- **Método del controlador:** `findLastNUsers()`
- **Endpoint:** `GET /practice/paginated/last/:n`
- **Descripción:** Retorna los últimos N usuarios creados

```bash
curl http://localhost:3000/practice/paginated/last/5
```

**Código del Controlador:**

```typescript
@Get('paginated/last/:n')
findLastNUsers(@Param('n', ParseIntPipe) n: number) {
  return this.practiceService.findLastNUsers(n);
}
```

**Código del Servicio:**

```typescript
findLastNUsers(n: number) {
  return this.prisma.user.findMany({
    take: n,
    orderBy: {
      createdAt: 'desc',
    },
  });
}
```

- **Descripción:** Retorna usuarios filtrados con metadata de paginación
- **Parámetros:**
  - `page`: número de página
  - `pageSize`: tamaño de página
  - `isActive`: filtro de estado (opcional)
  - `minAge`: edad mínima (opcional)
  - `maxAge`: edad máxima (opcional)

```bash
curl "http://localhost:3000/practice/paginated/filtered?page=1&pageSize=10&isActive=true&minAge=25&maxAge=40"
```

### 5.9 Cursor pagination básica

- **Método del controlador:** `findUsersAfterCursor()`
- **Endpoint:** `GET /practice/paginated/cursor`
- **Descripción:** Retorna usuarios después de un ID específico (cursor-based)
- **Parámetros:**
  - `cursor`: ID del cursor
  - `take`: cantidad a tomar (default: 10)

```bash
curl "http://localhost:3000/practice/paginated/cursor?cursor=5&take=10"
```

### 5.10 Cursor pagination completa

- **Método del controlador:** `findUsersCursorPaginated()`
- **Endpoint:** `GET /practice/paginated/cursor-complete`
- **Descripción:** Cursor pagination con información de siguiente página
- **Parámetros:**
  - `cursor`: ID del cursor (opcional)
  - `take`: cantidad a tomar (default: 10)

```bash
curl "http://localhost:3000/practice/paginated/cursor-complete?take=10"
curl "http://localhost:3000/practice/paginated/cursor-complete?cursor=5&take=10"
```

### 5.11 Obtener rango específico

- **Método del controlador:** `findUsersInRange()`
- **Endpoint:** `GET /practice/paginated/range`
- **Descripción:** Retorna usuarios en un rango específico de registros
- **Parámetros:**
  - `from`: registro inicial
  - `to`: registro final

```bash
curl "http://localhost:3000/practice/paginated/range?from=10&to=20"
```

### 5.12 Últimos N usuarios

- **Método del controlador:** `findLastNUsers()`
- **Endpoint:** `GET /practice/paginated/last/:n`
- **Descripción:** Retorna los últimos N usuarios creados
- **Parámetros:**
  - `n`: cantidad de usuarios

```bash
curl http://localhost:3000/practice/paginated/last/5
```

**Espejo SQL:**

```sql
SELECT * FROM "User" ORDER BY "id" DESC LIMIT 5;
```

---

### 💡 Desafíos Extra - Nivel 5

1. **La última página**: ¿Qué devuelve Prisma si pides `skip: 100` en una tabla de 25 registros?
2. **Offset vs Cursor**: Investiga por qué el `skip/take` (Offset) se vuelve lento en tablas de millones de registros y por qué el Nivel `5.9` (Cursor) es la solución estándar de la industria.
3. **Página Dinámica**: Intenta crear un comando `curl` que traiga la página 3, con un tamaño de 4 registros cada una. ¿Cuál serian el `skip` y el `take`?

---

## NIVEL 6 - AGREGACIONES Y AGRUPACIÓN

**Sinopsis:** Obtención de información estadística y resumen de datos mediante agrupamiento.

**Objetivos de aprendizaje:**

- Ejecutar funciones acumuladoras (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`).
- Agrupar registros por campos específicos utilizando `groupBy`.
- Aplicar filtros a grupos calculados mediante la cláusula `having`.

**Métodos a enfocar:**

- `aggregate()`
- `count()`
- `groupBy()`
- `having`

---

### 📂 **6.1 | Contar todos los usuarios**

---

- **Método del controlador:** `countAllUsers()`
- **Endpoint:** `GET /practice/stats/count-all`
- **Descripción:** Operación básica para obtener el volumen total de registros en la tabla.

```bash
curl http://localhost:3000/practice/stats/count-all
```

**Código del Controlador:**

```typescript
@Get('stats/count-all')
countUsers() {
  return this.practiceService.countUsers();
}
```

**Código del Servicio:**

```typescript
countUsers() {
  return this.prisma.user.count();
}
```

**Espejo SQL:**

```sql
SELECT COUNT(*) FROM "User";
```

**Resultado Esperado:**

```json
25
```

---

### 📂 **6.2 | Contar usuarios activos**

---

- **Método del controlador:** `countActiveUsers()`
- **Endpoint:** `GET /practice/stats/count-active`
- **Descripción:** Utiliza la cláusula `where` dentro de `count()` para segmentar el conteo.

```bash
curl http://localhost:3000/practice/stats/count-active
```

**Código del Controlador:**

```typescript
@Get('stats/count-active')
countActiveUsers() {
  return this.practiceService.countActiveUsers();
}
```

**Código del Servicio:**

```typescript
countActiveUsers() {
  return this.prisma.user.count({
    where: {
      isActive: true,
    },
  });
}
```

---

### 📂 **6.3 | Contar usuarios activos mayores de 30**

---

- **Método del controlador:** `countActiveUsersOlderThan30()`
- **Endpoint:** `GET /practice/stats/count-active-older-30`
- **Descripción:** Retorna el total de usuarios activos mayores de 30 años

```bash
curl http://localhost:3000/practice/stats/count-active-older-30
```

**Código del Controlador:**

```typescript
@Get('stats/count-active-older-30')
countActiveUsersOlderThan30() {
  return this.practiceService.countActiveUsersOlderThan30();
}
```

**Código del Servicio:**

```typescript
countActiveUsersOlderThan30() {
  return this.prisma.user.count({
    where: {
      isActive: true,
      age: { gt: 30 },
    },
  });
}
```

---

### 📂 **6.4 | Contar usuarios con edad definida**

---

- **Método del controlador:** `countUsersWithAge()`
- **Endpoint:** `GET /practice/stats/count-with-age`
- **Descripción:** Retorna el total de usuarios que tienen edad definida

```bash
curl http://localhost:3000/practice/stats/count-with-age
```

**Código del Controlador:**

```typescript
@Get('stats/count-with-age')
countUsersWithAge() {
  return this.practiceService.countUsersWithAge();
}
```

**Código del Servicio:**

```typescript
countUsersWithAge() {
  return this.prisma.user.count({
    where: {
      age: { not: null },
    },
  });
}
```

---

### 📂 **6.5 | Edad promedio**

---

- **Método del controlador:** `getAverageAge()`
- **Endpoint:** `GET /practice/stats/average-age`
- **Descripción:** Retorna la edad promedio de todos los usuarios

```bash
curl http://localhost:3000/practice/stats/average-age
```

**Código del Controlador:**

```typescript
@Get('stats/average-age')
getAverageAge() {
  return this.practiceService.averageAge();
}
```

**Código del Servicio:**

```typescript
averageAge() {
  return this.prisma.user.aggregate({
    _avg: {
      age: true,
    },
  });
}
```

---

### 📂 **6.6 | Suma de edades**

---

- **Método del controlador:** `getSumOfAges()`
- **Endpoint:** `GET /practice/stats/sum-ages`
- **Descripción:** Retorna la suma de todas las edades

```bash
curl http://localhost:3000/practice/stats/sum-ages
```

**Código del Controlador:**

```typescript
@Get('stats/sum-ages')
getSumOfAges() {
  return this.practiceService.sumAges();
}
```

**Código del Servicio:**

```typescript
sumAges() {
  return this.prisma.user.aggregate({
    _sum: {
      age: true,
    },
  });
}
```

---

### 📂 **6.7 | Edad mínima**

---

- **Método del controlador:** `getMinAge()`
- **Endpoint:** `GET /practice/stats/min-age`
- **Descripción:** Retorna la edad mínima entre todos los usuarios

```bash
curl http://localhost:3000/practice/stats/min-age
```

**Código del Controlador:**

```typescript
@Get('stats/min-age')
getMinAge() {
  return this.practiceService.getMinAge();
}
```

**Código del Servicio:**

```typescript
async getMinAge() {
  const result = await this.prisma.user.aggregate({
    _min: {
      age: true,
    },
  });
  return result._min.age;
}
```

---

### 📂 **6.8 | Edad máxima**

---

- **Método del controlador:** `getMaxAge()`
- **Endpoint:** `GET /practice/stats/max-age`
- **Descripción:** Retorna la edad máxima entre todos los usuarios

```bash
curl http://localhost:3000/practice/stats/max-age
```

**Código del Controlador:**

```typescript
@Get('stats/max-age')
getMaxAge() {
  return this.practiceService.getMaxAge();
}
```

**Código del Servicio:**

```typescript
async getMaxAge() {
  const result = await this.prisma.user.aggregate({
    _max: {
      age: true,
    },
  });
  return result._max.age;
}
```

---

### 📂 **6.9 | Estadísticas completas de edad**

---

- **Método del controlador:** `getUserAgeStats()`
- **Endpoint:** `GET /practice/stats/age-stats`
- **Descripción:** Retorna estadísticas completas: total, promedio, mínima, máxima, suma de edades

```bash
curl http://localhost:3000/practice/stats/age-stats
```

**Código del Controlador:**

```typescript
@Get('stats/age-stats')
getUserAgeStats() {
  return this.practiceService.getUserAgeStats();
}
```

**Código del Servicio:**

```typescript
async getUserAgeStats() {
  const result = await this.prisma.user.aggregate({
    _count: true,
    _avg: { age: true },
    _min: { age: true },
    _max: { age: true },
    _sum: { age: true },
  });

  return {
    totalUsers: result._count,
    averageAge: result._avg.age,
    youngestAge: result._min.age,
    oldestAge: result._max.age,
    sumOfAges: result._sum.age,
  };
}
```

---

### 📂 **6.10 | Estadísticas de usuarios activos**

---

- **Método del controlador:** `getActiveUsersStats()`
- **Endpoint:** `GET /practice/stats/active-stats`
- **Descripción:** Retorna estadísticas solo de usuarios activos

```bash
curl http://localhost:3000/practice/stats/active-stats
```

**Código del Controlador:**

```typescript
@Get('stats/active-stats')
getActiveUsersStats() {
  return this.practiceService.getActiveUsersStats();
}
```

**Código del Servicio:**

```typescript
async getActiveUsersStats() {
  const result = await this.prisma.user.aggregate({
    where: {
      isActive: true,
    },
    _count: true,
    _avg: { age: true },
    _min: { age: true },
    _max: { age: true },
  });

  return {
    activeUsers: result._count,
    averageAge: result._avg.age,
    youngestAge: result._min.age,
    oldestAge: result._max.age,
  };
}
```

---

### 📂 **6.11 | Agrupar por estado activo**

---

- **Método del controlador:** `getUsersByActiveStatus()`
- **Endpoint:** `GET /practice/stats/group-by-active`
- **Descripción:** Agrupa usuarios por estado activo y cuenta cuántos hay en cada grupo

```bash
curl http://localhost:3000/practice/stats/group-by-active
```

**Código del Controlador:**

```typescript
@Get('stats/group-by-active')
getUsersByActiveStatus() {
  return this.practiceService.getUsersByActiveStatus();
}
```

**Código del Servicio:**

```typescript
async getUsersByActiveStatus() {
  return this.prisma.user.groupBy({
    by: ['isActive'],
    _count: true,
  });
}
```

**Espejo SQL:**

```sql
SELECT "isActive", COUNT(*) FROM "User" GROUP BY "isActive";
```

**Resultado Esperado:**

```json
[
  { "isActive": 0, "_count": { "id": 4 } },
  { "isActive": 1, "_count": { "id": 21 } }
]
```

---

### 📂 **6.12 | Estadísticas agrupadas por activo**

---

- **Método del controlador:** `getUserStatsGroupedByActive()`
- **Endpoint:** `GET /practice/stats/group-stats`
- **Descripción:** Agrupa por estado activo con estadísticas de edad por grupo
- **Concepto:** Agrupación y conteo simultáneo

> [!TIP]
> **Object Shorthand**: Recuerda que al retornar objetos en el Service, `{ total, active }` crea automáticamente las llaves con esos nombres.

```bash
curl http://localhost:3000/practice/stats/group-stats
```

**Código del Controlador:**

```typescript
@Get('stats/group-stats')
getUserStatsGroupedByActive() {
  return this.practiceService.getUserStatsGroupedByActive();
}
```

**Código del Servicio:**

```typescript
async getUserStatsGroupedByActive() {
  return this.prisma.user.groupBy({
    by: ['isActive'],
    _count: true,
    _avg: {
      age: true,
    },
  });
}
```

---

### 📂 **6.13 | GroupBy con having**

---

- **Método del controlador:** `getActiveGroupsWithMoreThan5()`
- **Endpoint:** `GET /practice/group/active-more-than-5`
- **Descripción:** Agrupa por estado activo y filtra grupos que tengan más de 5 registros
- **Concepto:** Filtros aplicados DESPUÉS de la agrupación

```bash
curl http://localhost:3000/practice/group/active-more-than-5
```

**Código del Controlador:**

```typescript
@Get('group/active-more-than-5')
getActiveGroupsWithMoreThan5() {
  return this.practiceService.getActiveGroupsWithMoreThan5();
}
```

**Código del Servicio:**

```typescript
async getActiveGroupsWithMoreThan5() {
  return this.prisma.user.groupBy({
    by: ['isActive'],
    _count: true,
    having: {
      isActive: {
        _count: {
          gt: 5,
        },
      },
    },
  });
}
```

---

### 📂 **6.14 | GroupBy con where y having**

---

- **Método del controlador:** `getAgeGroupsFiltered()`
- **Endpoint:** `GET /practice/group/age-filtered`
- **Descripción:** Filtra usuarios con edad (where), agrupa por activo, y filtra grupos con >= 2 registros (having)
- **Concepto:** Combinación de filtros pre y post agrupación

```bash
curl http://localhost:3000/practice/group/age-filtered
```

**Código del Controlador:**

```typescript
@Get('group/age-filtered')
getAgeGroupsFiltered() {
  return this.practiceService.getAgeGroupsFiltered();
}
```

**Código del Servicio:**

```typescript
async getAgeGroupsFiltered() {
  return this.prisma.user.groupBy({
    by: ['isActive'],
    where: {
      age: { not: null },
    },
    _count: true,
    having: {
      isActive: {
        _count: {
          gt: 2,
        },
      },
    },
  });
}
```

---

### 📂 **6.15 | Dashboard completo con estadísticas**

---

- **Método del controlador:** `getDashboardStats()`
- **Endpoint:** `GET /practice/stats/dashboard`
- **Descripción:** Retorna un dashboard completo con múltiples estadísticas del sistema

```bash
curl http://localhost:3000/practice/stats/dashboard
```

**Código del Controlador:**

```typescript
@Get('stats/dashboard')
getDashboardStats() {
  return this.practiceService.getDashboardStats();
}
```

**Código del Servicio:**

```typescript
async getDashboardStats() {
  const [
    totalUsers,
    activeUsers,
    inactiveUsers,
    usersWithAge,
    ageStats,
    recentUsers,
  ] = await Promise.all([
    this.prisma.user.count(),
    this.prisma.user.count({ where: { isActive: true } }),
    this.prisma.user.count({ where: { isActive: false } }),
    this.prisma.user.count({ where: { age: { not: null } } }),
    this.prisma.user.aggregate({
      where: { age: { not: null } },
      _avg: { age: true },
      _min: { age: true },
      _max: { age: true },
    }),
    this.prisma.user.count({
      where: {
        createdAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // últimos 7 días
        },
      },
    }),
  ]);

  return {
    users: {
      total: totalUsers,
      active: activeUsers,
      inactive: inactiveUsers,
      withAge: usersWithAge,
      recentlyCreated: recentUsers,
    },
    ageStatistics: {
      average: ageStats._avg.age,
      youngest: ageStats._min.age,
      oldest: ageStats._max.age,
    },
  };
}
```

---

### 📂 **6.16 | Usuarios por categoría de edad**

---

- **Método del controlador:** `getUsersByAgeCategory()`
- **Endpoint:** `GET /practice/stats/age-categories`
- **Descripción:** Clasifica usuarios por categorías de edad: jóvenes (<25), adultos (25-39), seniors (40+)

```bash
curl http://localhost:3000/practice/stats/age-categories
```

**Código del Controlador:**

```typescript
@Get('stats/age-categories')
getUsersByAgeCategory() {
  return this.practiceService.getUsersByAgeCategory();
}
```

**Código del Servicio:**

```typescript
async getUsersByAgeCategory() {
  const [young, adult, senior, withoutAge] = await Promise.all([
    this.prisma.user.count({ where: { age: { lt: 25 } } }),
    this.prisma.user.count({ where: { age: { gte: 25, lt: 40 } } }),
    this.prisma.user.count({ where: { age: { gte: 40 } } }),
    this.prisma.user.count({ where: { age: null } }),
  ]);

  return {
    young: { range: '<25', count: young },
    adult: { range: '25-39', count: adult },
    senior: { range: '40+', count: senior },
    unknown: { range: 'N/A', count: withoutAge },
  };
}
```

---

### 📂 **6.17 | Rango de fechas de creación**

---

- **Método del controlador:** `getCreationDateRange()`
- **Endpoint:** `GET /practice/stats/creation-range`
- **Descripción:** Retorna la fecha del primer y último usuario creado

```bash
curl http://localhost:3000/practice/stats/creation-range
```

**Código del Controlador:**

```typescript
@Get('stats/creation-range')
getCreationDateRange() {
  return this.practiceService.getCreationDateRange();
}
```

**Código del Servicio:**

```typescript
async getCreationDateRange() {
  const result = await this.prisma.user.aggregate({
    _min: {
      createdAt: true,
    },
    _max: {
      createdAt: true,
    },
  });

  return {
    firstUserCreated: result._min.createdAt,
    lastUserCreated: result._max.createdAt,
  };
}
```

---

### 📂 **6.18 | Usuarios creados por periodo**

---

- **Método del controlador:** `getUsersCreatedByPeriod()`
- **Endpoint:** `GET /practice/stats/created-by-period`
- **Descripción:** Retorna cantidad de usuarios creados en los últimos 7, 30 y 90 días

```bash
curl http://localhost:3000/practice/stats/created-by-period
```

**Código del Controlador:**

```typescript
@Get('stats/created-by-period')
getUsersCreatedByPeriod() {
  return this.practiceService.getUsersCreatedByPeriod();
}
```

**Código del Servicio:**

```typescript
async getUsersCreatedByPeriod() {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  const [last7Days, last30Days, last90Days] = await Promise.all([
    this.prisma.user.count({
      where: { createdAt: { gte: new Date(now - 7 * day) } },
    }),
    this.prisma.user.count({
      where: { createdAt: { gte: new Date(now - 30 * day) } },
    }),
    this.prisma.user.count({
      where: { createdAt: { gte: new Date(now - 90 * day) } },
    }),
  ]);

  return {
    last7Days,
    last30Days,
    last90Days,
  };
}
```

---

## MÉTODOS DE QUERY DE PRISMA - REFERENCIA COMPLETA

### Métodos Principales de Consulta

#### `findMany()`

- **Propósito:** Retorna múltiples registros que coinciden con los filtros
- **Uso típico:** Listar usuarios con filtros opcionales
- **Ejemplo:** `prisma.user.findMany({ where: { isActive: true } })`

#### `findUnique()`

- **Propósito:** Retorna un único registro basado en un campo único
- **Uso típico:** Buscar por ID, email u otro campo único
- **Ejemplo:** `prisma.user.findUnique({ where: { id: 1 } })`

#### `findFirst()`

- **Propósito:** Retorna el primer registro que coincide con los filtros
- **Uso típico:** Obtener el registro más antiguo/reciente ordenado
- **Ejemplo:** `prisma.user.findFirst({ orderBy: { createdAt: 'desc' } })`

#### `findMany()` con `select`

- **Propósito:** Retorna solo campos específicos
- **Uso típico:** Optimizar consultas retornando solo datos necesarios
- **Ejemplo:** `prisma.user.findMany({ select: { id: true, name: true } })`

### Métodos de Conteo

#### `count()`

- **Propósito:** Cuenta el número de registros que coinciden con los filtros
- **Uso típico:** Obtener totales para paginación o estadísticas
- **Ejemplo:** `prisma.user.count({ where: { isActive: true } })`

### Métodos de Agregación

#### `aggregate()`

- **Propósito:** Realiza cálculos matemáticos sobre los datos
- **Operaciones disponibles:** `_count`, `_sum`, `_avg`, `_min`, `_max`
- **Uso típico:** Estadísticas de edad, sumas, promedios
- **Ejemplo:** `prisma.user.aggregate({ _avg: { age: true }, _count: true })`

### Métodos de Agrupamiento

#### `groupBy()`

- **Propósito:** Agrupa registros por campos y aplica agregaciones
- **Uso típico:** Estadísticas por categorías, conteos por grupos
- **Ejemplo:** `prisma.user.groupBy({ by: ['isActive'], _count: true })`

### Cláusulas Principales

#### `where`

- **Propósito:** Filtra registros según condiciones
- **Operadores:** `gt`, `gte`, `lt`, `lte`, `not`, `in`, `notIn`, `contains`, `startsWith`, `endsWith`
- **Lógicos:** `AND`, `OR`, `NOT`
- **Ejemplo:** `{ where: { age: { gt: 18 }, isActive: true } }`

#### `orderBy`

- **Propósito:** Ordena los resultados
- **Formato simple:** `{ orderBy: { age: 'asc' } }`
- **Formato múltiple:** `{ orderBy: [{ isActive: 'desc' }, { age: 'asc' }] }`
- **Direcciones:** `'asc'` (ascendente), `'desc'` (descendente)

#### `skip` y `take`

- **Propósito:** Implementa paginación
- **skip:** Número de registros a saltar (OFFSET)
- **take:** Número de registros a tomar (LIMIT)
- **Ejemplo:** `{ skip: 10, take: 5 }`

#### `cursor`

- **Propósito:** Implementa cursor-based pagination
- **Uso:** Más eficiente para grandes datasets
- **Ejemplo:** `{ cursor: { id: 100 }, take: 10 }`

#### `select`

- **Propósito:** Selecciona campos específicos
- **Inclusión:** `{ select: { name: true, email: true } }`
- **Exclusión:** `{ select: { password: false } }`

#### `include`

- **Propósito:** Incluye relaciones de otros modelos
- **Uso:** Carga datos relacionados en una sola consulta
- **Ejemplo:** `{ include: { posts: true } }`

### Operadores de Comparación

| Operador | Descripción     | Ejemplo                            |
| -------- | --------------- | ---------------------------------- |
| `equals` | Igualdad exacta | `{ age: 30 }`                      |
| `gt`     | Mayor que       | `{ age: { gt: 30 } }`              |
| `gte`    | Mayor o igual   | `{ age: { gte: 30 } }`             |
| `lt`     | Menor que       | `{ age: { lt: 30 } }`              |
| `lte`    | Menor o igual   | `{ age: { lte: 30 } }`             |
| `not`    | Diferente de    | `{ age: { not: 30 } }`             |
| `in`     | En lista        | `{ age: { in: [20, 30, 40] } }`    |
| `notIn`  | No en lista     | `{ age: { notIn: [20, 30, 40] } }` |

### Operadores de Texto

| Operador              | Descripción               | Ejemplo                                               |
| --------------------- | ------------------------- | ----------------------------------------------------- |
| `contains`            | Contiene texto            | `{ name: { contains: "Juan" } }`                      |
| `startsWith`          | Comienza con              | `{ name: { startsWith: "Mar" } }`                     |
| `endsWith`            | Termina con               | `{ name: { endsWith: "ía" } }`                        |
| `mode: 'insensitive'` | Sin mayúsculas/minúsculas | `{ name: { contains: "juan", mode: 'insensitive' } }` |

### Operadores Lógicos

| Operador | Descripción            | Ejemplo                                              |
| -------- | ---------------------- | ---------------------------------------------------- |
| `AND`    | Todas las condiciones  | `{ AND: [{ isActive: true }, { age: { gt: 18 } }] }` |
| `OR`     | Al menos una condición | `{ OR: [{ age: { lt: 25 } }, { age: { gt: 60 } }] }` |
| `NOT`    | Niega condición        | `{ NOT: { isActive: false } }`                       |

### Valores Especiales

| Operador        | Descripción   | Ejemplo                  |
| --------------- | ------------- | ------------------------ |
| `null`          | Valor nulo    | `{ age: null }`          |
| `{ not: null }` | Valor no nulo | `{ age: { not: null } }` |

---

## Resumen de Operadores

### Operadores de Comparación

| Operador                 | Descripción                           | Ejemplo                            |
| ------------------------ | ------------------------------------- | ---------------------------------- |
| `equals` o valor directo | Igualdad exacta                       | `{ age: 30 }`                      |
| `gt`                     | Mayor que (greater than)              | `{ age: { gt: 30 } }`              |
| `gte`                    | Mayor o igual (greater than or equal) | `{ age: { gte: 30 } }`             |
| `lt`                     | Menor que (less than)                 | `{ age: { lt: 25 } }`              |
| `lte`                    | Menor o igual (less than or equal)    | `{ age: { lte: 25 } }`             |
| `not`                    | Diferente de                          | `{ age: { not: 30 } }`             |
| `in`                     | Valor está en lista                   | `{ age: { in: [25, 30, 35] } }`    |
| `notIn`                  | Valor NO está en lista                | `{ age: { notIn: [25, 30, 35] } }` |

### Operadores de Texto

| Operador              | Descripción                           | Ejemplo                                               |
| --------------------- | ------------------------------------- | ----------------------------------------------------- |
| `contains`            | Contiene el texto                     | `{ name: { contains: "Juan" } }`                      |
| `startsWith`          | Empieza con                           | `{ name: { startsWith: "Maria" } }`                   |
| `endsWith`            | Termina con                           | `{ name: { endsWith: "ez" } }`                        |
| `mode: 'insensitive'` | Búsqueda sin distinción de mayúsculas | `{ name: { contains: "juan", mode: 'insensitive' } }` |

**Nota:** El modo `insensitive` no está disponible en SQLite.

### Operadores Lógicos

| Operador | Descripción                                                             | Ejemplo                                              |
| -------- | ----------------------------------------------------------------------- | ---------------------------------------------------- |
| `AND`    | Todas las condiciones deben cumplirse (implícito o explícito con `AND`) | `{ isActive: true, age: { gt: 30 } }`                |
| `OR`     | Al menos una condición debe cumplirse                                   | `{ OR: [{ age: { lt: 25 } }, { age: { gt: 40 } }] }` |
| `NOT`    | Niega la condición                                                      | `{ NOT: { isActive: true } }`                        |

### Valores Especiales

| Operador        | Descripción                  | Ejemplo                  |
| --------------- | ---------------------------- | ------------------------ |
| `null`          | Para buscar valores nulos    | `{ age: null }`          |
| `{ not: null }` | Para buscar valores no nulos | `{ age: { not: null } }` |

---

## Notas Adicionales

- Todos los endpoints retornan datos en formato JSON
- Los parámetros de ruta (`:param`) son obligatorios
- Los parámetros de query (`?param=value`) son opcionales en los endpoints que los utilizan
- Los filtros de edad esperan valores numéricos enteros
- Los filtros de texto distinguen mayúsculas y minúsculas por defecto (excepto con `mode: 'insensitive'` en bases de datos compatibles)

---

## Convenciones de Nomenclatura Utilizadas

### Métodos del Controlador

- **Prefijos:** `find`, `get`, `count` para indicar el tipo de operación
- **Sufijos:** `Users`, `By...`, `Ordered`, `Paginated` para indicar el resultado
- **Ejemplos:** `findActiveUsers()`, `getAverageAge()`, `countAllUsers()`

### Métodos del Servicio

- **Misma convención** que el controlador para mantener consistencia
- **Correlación 1:1** con los métodos del controlador

### Endpoints

- **Formato:** `/practice/{categoria}/{accion}`
- **Categorías:** `all`, `user`, `active`, `email`, `ordered`, `paginated`, `stats`
- **Acciones:** Descriptivas y en inglés (snake_case)

### Parámetros

- **Ruta (`:param`):** Obligatorios, usados para IDs o valores específicos
- **Query (`?param=value`):** Opcionales, usados para filtros y configuración

---

## Buenas Prácticas Implementadas

1. **Separación de responsabilidades:** Controller maneja HTTP, Service maneja lógica de negocio
2. **Validación de tipos:** Uso de `ParseIntPipe`, `ParseBoolPipe` para parámetros
3. **Documentación completa:** Comentarios descriptivos en todos los métodos
4. **Nomenclatura consistente:** Convenciones claras y predecibles
5. **Flexibilidad:** Parámetros opcionales y filtros dinámicos donde es apropiado
6. **Optimización:** Uso de `select`, `skip/take`, `cursor` para consultas eficientes

# Documentación de Endpoints - Practice API (Continuación)

---

## EVOLUCIÓN DEL SCHEMA: AGREGANDO RELACIONES

### Contexto

Hasta el Nivel 6, trabajamos únicamente con la tabla `User`. A partir del Nivel 7, expandimos nuestro schema para incluir **relaciones entre tablas**, lo que nos permite practicar consultas más complejas y realistas.

### Nuevo Schema con Relaciones

El schema actualizado incluye las siguientes tablas y relaciones:

```prisma
// Usuario (tabla base existente)
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  age       Int?
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // NUEVAS RELACIONES
  posts     Post[]         // One-to-many: Un usuario tiene muchos posts
  profile   Profile?       // One-to-one: Un usuario tiene un perfil
  categories UserCategory[] // Many-to-many: Usuario con categorías de interés
}

// NUEVA: Perfil (one-to-one con User)
model Profile {
  id        Int      @id @default(autoincrement())
  bio       String?
  avatar    String?
  userId    Int      @unique  // @unique hace que sea one-to-one
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// NUEVA: Posts (one-to-many con User)
model Post {
  id          Int       @id @default(autoincrement())
  title       String
  content     String?
  published   Boolean   @default(false)
  viewCount   Int       @default(0)
  authorId    Int
  author      User      @relation(fields: [authorId], references: [id], onDelete: Cascade)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  comments       Comment[]      // One-to-many: Post tiene comentarios
  postCategories PostCategory[] // Many-to-many: Post con categorías
}

// NUEVA: Comentarios (one-to-many con Post)
model Comment {
  id         Int      @id @default(autoincrement())
  content    String
  postId     Int
  post       Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  authorName String
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
}

// NUEVA: Categorías
model Category {
  id          Int      @id @default(autoincrement())
  name        String   @unique
  description String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  posts PostCategory[] // Many-to-many con Posts
  users UserCategory[] // Many-to-many con Users
}

// NUEVA: Tabla intermedia Post-Category (many-to-many)
model PostCategory {
  id         Int      @id @default(autoincrement())
  postId     Int
  categoryId Int
  post       Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  category   Category @relation(fields: [categoryId], references: [id], onDelete: Cascade)
  assignedAt DateTime @default(now())

  @@unique([postId, categoryId])
}

// NUEVA: Tabla intermedia User-Category (many-to-many)
model UserCategory {
  id         Int      @id @default(autoincrement())
  userId     Int
  categoryId Int
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  category   Category @relation(fields: [categoryId], references: [id], onDelete: Cascade)
  assignedAt DateTime @default(now())

  @@unique([userId, categoryId])
}
```

### Tipos de Relaciones Implementadas

#### 1. **One-to-One** (Usuario ↔ Perfil)

- Un usuario tiene exactamente un perfil
- Un perfil pertenece a exactamente un usuario
- Se implementa con `@unique` en la foreign key

#### 2. **One-to-Many** (Usuario → Posts, Post → Comentarios)

- Un usuario puede tener muchos posts
- Un post pertenece a un solo usuario
- Un post puede tener muchos comentarios
- Un comentario pertenece a un solo post

#### 3. **Many-to-Many** (Posts ↔ Categorías, Usuarios ↔ Categorías)

- Un post puede tener múltiples categorías
- Una categoría puede estar en múltiples posts
- Se implementa con tabla intermedia explícita

### Datos de Ejemplo

Los datos de ejemplo incluyen:

- **27 usuarios** (ya existentes desde Nivel 1-6)
- **5 perfiles** asociados a los primeros 5 usuarios
- **5 categorías**: Tecnología, Diseño, Negocios, Educación, Lifestyle
- **11 posts** distribuidos entre los primeros 5 usuarios
- **13 comentarios** en varios posts
- **Relaciones many-to-many** establecidas entre posts y categorías

**Ejemplo de datos:**

- Juan Pérez (userId=1) tiene 3 posts sobre TypeScript y Prisma
- María González (userId=2) tiene 2 posts sobre diseño UX
- Carlos Rodríguez (userId=3) tiene 2 posts sobre gestión de equipos
- Algunos posts están publicados (`published=true`), otros son borradores
- Los posts tienen diferentes cantidades de vistas (`viewCount`)

---

## NIVEL 7 - RELACIONES E INTEGRIDAD

**Sinopsis:** Carga de modelos relacionados y gestión de vínculos entre tablas.

**Objetivos de aprendizaje:**

- Dominar la carga de relaciones (`1:1`, `1:n`, `n:m`) de forma plana y anidada.
- Utilizar `include` para enriquecer el objeto principal con sus dependencias.
- Implementar conteos relacionales eficientes.

**Métodos a enfocar:**

- `include`

---

### 📂 **7.1 | Include básico - ONE-TO-ONE**

---

- **Método del controlador:** `findUsersWithProfile()`
- **Endpoint:** `GET /practice/relations/users-with-profile`
- **Descripción:** Retorna usuarios con sus perfiles completos (relación one-to-one)
- **Concepto:** Include básico en relación one-to-one

```bash
curl http://localhost:3000/practice/relations/users-with-profile
```

**Código del Controlador:**

```typescript
@Get('relations/users-with-profile')
findUsersWithProfile() {
  return this.practiceService.findUsersWithProfile();
}
```

**Código del Servicio:**

```typescript
findUsersWithProfile() {
  return this.prisma.user.findMany({
    include: {
      profile: true,
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT u.*, p.*
FROM "User" u
LEFT JOIN "Profile" p ON u."id" = p."userId";
```

**Nota Técnica:** Prisma usa un `LEFT JOIN` (o varias queries optimizadas) para asegurar que se traigan los usuarios aunque no tengan perfil.

**Resultado esperado:**

```json
[
  {
    "id": 1,
    "email": "juan.perez@email.com",
    "name": "Juan Pérez",
    "age": 28,
    "isActive": true,
    "profile": {
      "id": 1,
      "bio": "Desarrollador Full Stack apasionado por la tecnología",
      "avatar": "https://avatar.com/juan.jpg",
      "userId": 1
    }
  }
]
```

---

---

### 📂 **7.2 | Usuarios con sus posts (one-to-many)**

---

- **Método del controlador:** `findUsersWithPosts()`
- **Endpoint:** `GET /practice/relations/users-with-posts`
- **Descripción:** Retorna usuarios con todos sus posts (relación one-to-many)
- **Concepto:** Include básico en relación one-to-many

```bash
curl http://localhost:3000/practice/relations/users-with-posts
```

**Código del Controlador:**

```typescript
@Get('relations/users-with-posts')
findUsersWithPosts() {
  return this.practiceService.findUsersWithPosts();
}
```

**Código del Servicio:**

```typescript
findUsersWithPosts() {
  return this.prisma.user.findMany({
    include: {
      posts: true,
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT u.*, post.*
FROM "User" u
LEFT JOIN "Post" post ON u."id" = post."authorId";
```

---

### 💡 Desafíos Extra - Nivel 7

1. **La trampa del include**: ¿Qué pasa si haces `include` de una relación muy grande sin filtros? Investiga el problema de "N+1 queries" y cómo Prisma intenta mitigarlo.
2. **Anidamiento profundo**: Intenta explicar qué SQL generaría el endpoint `7.5` (Usuario -> Posts -> Comentarios). ¡Tendrías dos JOINs!
3. **Filtros Relacionales**: En el endpoint `7.6`, ¿el `where` filtra a los usuarios o a los posts que trae el include? Haz la prueba y observa el resultado.

---

### 📂 **7.3 | Usuarios con perfil Y posts**

---

- **Método del controlador:** `findUsersWithProfileAndPosts()`
- **Endpoint:** `GET /practice/relations/users-complete`
- **Descripción:** Include múltiple - trae perfil y posts del usuario
- **Concepto:** Múltiples relaciones en un solo query

```bash
curl http://localhost:3000/practice/relations/users-complete
```

**Código del Controlador:**

```typescript
@Get('relations/users-complete')
findUsersWithProfileAndPosts() {
  return this.practiceService.findUsersWithProfileAndPosts();
}
```

**Código del Servicio:**

```typescript
findUsersWithProfileAndPosts() {
  return this.prisma.user.findMany({
    include: {
      profile: true,
      posts: true,
    },
  });
}
```

---

---

### 📂 **7.4 | Posts con comentarios**

---

- **Método del controlador:** `findPostsWithComments()`
- **Endpoint:** `GET /practice/relations/posts-with-comments`
- **Descripción:** Posts con sus comentarios anidados
- **Concepto:** Include anidado simple

```bash
curl http://localhost:3000/practice/relations/posts-with-comments
```

**Código del Controlador:**

```typescript
@Get('relations/posts-with-comments')
findPostsWithComments() {
  return this.practiceService.findPostsWithComments();
}
```

**Código del Servicio:**

```typescript
findPostsWithComments() {
  return this.prisma.post.findMany({
    include: {
      comments: true,
    },
  });
}
```

---

---

### 📂 **7.5 | Usuario con posts y comentarios (nested)**

---

- **Método del controlador:** `findUsersWithPostsAndComments()`
- **Endpoint:** `GET /practice/relations/users-nested`
- **Descripción:** Usuario → Posts → Comentarios (3 niveles de profundidad)
- **Concepto:** Include anidado múltiple nivel

```bash
curl http://localhost:3000/practice/relations/users-nested
```

**Código del Controlador:**

```typescript
@Get('relations/users-nested')
findUsersWithPostsAndComments() {
  return this.practiceService.findUsersWithPostsAndComments();
}
```

**Código del Servicio:**

```typescript
findUsersWithPostsAndComments() {
  return this.prisma.user.findMany({
    include: {
      posts: {
        include: {
          comments: true,
        },
      },
    },
  });
}
```

---

---

### 📂 **7.6 | Usuarios con solo posts publicados**

---

- **Método del controlador:** `findUsersWithPublishedPosts()`
- **Endpoint:** `GET /practice/relations/users-published-posts`
- **Descripción:** Include con filtro `where` en la relación
- **Concepto:** Filtrar datos relacionados

```bash
curl http://localhost:3000/practice/relations/users-published-posts
```

**Código del Controlador:**

```typescript
@Get('relations/users-published-posts')
findUsersWithPublishedPosts() {
  return this.practiceService.findUsersWithPublishedPosts();
}
```

**Código del Servicio:**

```typescript
findUsersWithPublishedPosts() {
  return this.prisma.user.findMany({
    include: {
      posts: {
        where: {
          published: true,
        },
      },
    },
  });
}
```

---

---

### 📂 **7.7 | Usuarios con posts ordenados por views**

---

- **Método del controlador:** `findUsersWithPostsOrderedByViews()`
- **Endpoint:** `GET /practice/relations/users-posts-by-views`
- **Descripción:** Posts ordenados por número de vistas descendente
- **Concepto:** Ordenamiento en relaciones

```bash
curl http://localhost:3000/practice/relations/users-posts-by-views
```

**Código del Controlador:**

```typescript
@Get('relations/users-posts-by-views')
findUsersWithPostsOrderedByViews() {
  return this.practiceService.findUsersWithPostsOrderedByViews();
}
```

**Código del Servicio:**

```typescript
findUsersWithPostsOrderedByViews() {
  return this.prisma.user.findMany({
    include: {
      posts: {
        orderBy: {
          viewCount: 'desc',
        },
      },
    },
  });
}
```

---

---

### 📂 **7.8 | Usuarios con últimos 3 posts**

---

- **Método del controlador:** `findUsersWithLast3Posts()`
- **Endpoint:** `GET /practice/relations/users-last-3-posts`
- **Descripción:** Paginación en relaciones - solo últimos 3 posts por usuario
- **Concepto:** Limitación con `take` en relaciones

```bash
curl http://localhost:3000/practice/relations/users-last-3-posts
```

**Código del Controlador:**

```typescript
@Get('relations/users-last-3-posts')
findUsersWithLast3Posts() {
  return this.practiceService.findUsersWithLast3Posts();
}
```

**Código del Servicio:**

```typescript
findUsersWithLast3Posts() {
  return this.prisma.user.findMany({
    include: {
      posts: {
        take: 3,
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
  });
}
```

---

---

### 📂 **7.9 | Usuarios con posts filtrados y paginados**

---

- **Método del controlador:** `findUsersWithFilteredPosts()`
- **Endpoint:** `GET /practice/relations/users-filtered-posts`
- **Descripción:** Combina where, orderBy y take en relaciones
- **Concepto:** Filtrado complejo en relaciones

```bash
curl http://localhost:3000/practice/relations/users-filtered-posts
```

**Código del Controlador:**

```typescript
@Get('relations/users-filtered-posts')
findUsersWithFilteredPosts() {
  return this.practiceService.findUsersWithFilteredPosts();
}
```

**Código del Servicio:**

```typescript
findUsersWithFilteredPosts() {
  return this.prisma.user.findMany({
    where: {
      isActive: true,
    },
    include: {
      posts: {
        where: {
          published: true,
          viewCount: { gte: 100 },
        },
        orderBy: {
          viewCount: 'desc',
        },
        take: 5,
      },
    },
  });
}
```

---

---

### 📂 **7.10 | Usuario específico con todas sus relaciones**

---

- **Método del controlador:** `findUserWithRelations()`
- **Endpoint:** `GET /practice/relations/user/:id/complete`
- **Descripción:** Un usuario con perfil, posts y comentarios de posts
- **Concepto:** Include completo en findUnique

```bash
curl http://localhost:3000/practice/relations/user/1/complete
```

**Código del Controlador:**

```typescript
@Get('relations/user/:id/complete')
findUserWithRelations(@Param('id', ParseIntPipe) userId: number) {
  return this.practiceService.findUserWithRelations(userId);
}
```

**Código del Servicio:**

```typescript
findUserWithRelations(userId: number) {
  return this.prisma.user.findUnique({
    where: { id: userId },
    include: {
      profile: true,
      posts: {
        include: {
          comments: true,
        },
      },
    },
  });
}
```

---

---

### 📂 **7.11 | Posts con categorías (many-to-many)**

---

- **Método del controlador:** `findPostsWithCategories()`
- **Endpoint:** `GET /practice/relations/posts-with-categories`
- **Descripción:** Posts con categorías a través de tabla intermedia
- **Concepto:** Relación many-to-many con tabla intermedia explícita

```bash
curl http://localhost:3000/practice/relations/posts-with-categories
```

**Código del Controlador:**

```typescript
@Get('relations/posts-with-categories')
findPostsWithCategories() {
  return this.practiceService.findPostsWithCategories();
}
```

**Código del Servicio:**

```typescript
findPostsWithCategories() {
  return this.prisma.post.findMany({
    include: {
      postCategories: {
        include: {
          category: true,
        },
      },
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT p.*, c.*
FROM "Post" p
LEFT JOIN "PostCategory" pc ON p."id" = pc."postId"
LEFT JOIN "Category" c ON pc."categoryId" = c."id";
```

---

---

### 📂 **7.12 | Usuarios con sus categorías de interés**

---

- **Método del controlador:** `findUsersWithCategories()`
- **Endpoint:** `GET /practice/relations/users-with-categories`
- **Descripción:** Usuarios con categorías many-to-many
- **Concepto:** Many-to-many desde el otro lado de la relación

```bash
curl http://localhost:3000/practice/relations/users-with-categories
```

**Código del Controlador:**

```typescript
@Get('relations/users-with-categories')
findUsersWithCategories() {
  return this.practiceService.findUsersWithCategories();
}
```

**Código del Servicio:**

```typescript
findUsersWithCategories() {
  return this.prisma.user.findMany({
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });
}
```

---

---

### 📂 **7.13 | Posts con autor y comentarios (bidireccional)**

---

- **Método del controlador:** `findPostsWithAuthorAndComments()`
- **Endpoint:** `GET /practice/relations/posts-complete`
- **Descripción:** Post con relación hacia arriba (autor) y hacia abajo (comentarios)
- **Concepto:** Navegación bidireccional de relaciones

```bash
curl http://localhost:3000/practice/relations/posts-complete
```

**Código del Controlador:**

```typescript
@Get('relations/posts-complete')
findPostsWithAuthorAndComments() {
  return this.practiceService.findPostsWithAuthorAndComments();
}
```

**Código del Servicio:**

```typescript
findPostsWithAuthorAndComments() {
  return this.prisma.post.findMany({
    include: {
      author: true,
      comments: true,
    },
  });
}
```

---

### 📂 **7.14 | Include profundo (3+ niveles)**

---

- **Método del controlador:** `findUsersDeepInclude()`
- **Endpoint:** `GET /practice/relations/users-deep`
- **Descripción:** Demuestra la navegación profunda por el grafo de relaciones: Usuario → Profile, Posts → Comentarios, Posts → Categorías.
- **Concepto:** Include con múltiples niveles y ramas

```bash
curl http://localhost:3000/practice/relations/users-deep
```

**Código del Controlador:**

```typescript
@Get('relations/users-deep')
findUsersDeepInclude() {
  return this.practiceService.findUsersDeepInclude();
}
```

**Código del Servicio:**

```typescript
findUsersDeepInclude() {
  return this.prisma.user.findMany({
    include: {
      profile: true,
      posts: {
        include: {
          comments: true,
          postCategories: {
            include: {
              category: true,
            },
          },
        },
      },
    },
  });
}
```

---

---

### 📂 **7.15 | Usuarios con conteo de posts**

---

- **Método del controlador:** `findUsersWithPostCount()`
- **Endpoint:** `GET /practice/relations/users-post-count`
- **Descripción:** Usuario con `_count` para contar posts sin traerlos
- **Concepto:** Conteo eficiente sin cargar datos

```bash
curl http://localhost:3000/practice/relations/users-post-count
```

**Código del Controlador:**

```typescript
@Get('relations/users-post-count')
findUsersWithPostCount() {
  return this.practiceService.findUsersWithPostCount();
}
```

**Código del Servicio:**

```typescript
findUsersWithPostCount() {
  return this.prisma.user.findMany({
    include: {
      _count: {
        select: {
          posts: true,
        },
      },
    },
  });
}
```

**Resultado esperado:**

```json
[
  {
    "id": 1,
    "name": "Juan Pérez",
    "email": "juan.perez@email.com",
    "_count": {
      "posts": 3
    }
  }
]
```

---

## NIVEL 8 - SELECCIÓN Y PROYECCIÓN

**Sinopsis:** Optimización de la transferencia de datos mediante la selección de campos.

**Objetivos de aprendizaje:**

- Diferenciar entre `include` (añadir) y `select` (reemplazar).
- Proyectar datos específicos de modelos principales y relacionados.
- Mejorar el rendimiento reduciendo el tamaño del payload.

**Métodos a enfocar:**

- `select`

---

### 📂 **8.1 | Select básico con relación**

---

- **Método del controlador:** `findUsersSelectWithProfile()`
- **Endpoint:** `GET /practice/select/users-with-profile`
- **Descripción:** Select de campos específicos del usuario + perfil completo
- **Concepto:** Select básico con relación

```bash
curl http://localhost:3000/practice/select/users-with-profile
```

**Código del Controlador:**

```typescript
@Get('select/users-with-profile')
findUsersSelectWithProfile() {
  return this.practiceService.findUsersSelectWithProfile();
}
```

**Código del Servicio:**

```typescript
findUsersSelectWithProfile() {
  return this.prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      profile: true,
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT u."id", u."name", u."email", p."bio", p."avatar"
FROM "User" u
LEFT JOIN "Profile" p ON u."id" = p."userId";
```

**Diferencia Clave:** A diferencia de `include` (que hace `u.*`), `select` solo pide los campos listados, reduciendo el tráfico de datos.

---

---

### 📂 **8.2 | Usuarios con campos específicos del perfil**

---

- **Método del controlador:** `findUsersWithProfileFields()`
- **Endpoint:** `GET /practice/select/users-profile-fields`
- **Descripción:** Select también en la relación (solo bio y avatar)
- **Concepto:** Select anidado para optimizar queries

```bash
curl http://localhost:3000/practice/select/users-profile-fields
```

**Código del Controlador:**

```typescript
@Get('select/users-profile-fields')
findUsersWithProfileFields() {
  return this.practiceService.findUsersWithProfileFields();
}
```

**Código del Servicio:**

```typescript
findUsersWithProfileFields() {
  return this.prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      profile: {
        select: {
          bio: true,
          avatar: true,
        },
      },
    },
  });
}
```

---

---

### 📂 **8.3 | Usuarios con títulos de posts**

---

- **Método del controlador:** `findUsersWithPostTitles()`
- **Endpoint:** `GET /practice/select/users-post-titles`
- **Descripción:** Solo información esencial de posts
- **Concepto:** Reducir payload en one-to-many

```bash
curl http://localhost:3000/practice/select/users-post-titles
```

**Código del Controlador:**

```typescript
@Get('select/users-post-titles')
findUsersWithPostTitles() {
  return this.practiceService.findUsersWithPostTitles();
}
```

**Código del Servicio:**

```typescript
findUsersWithPostTitles() {
  return this.prisma.user.findMany({
    select: {
      id: true,
      name: true,
      posts: {
        select: {
          id: true,
          title: true,
          createdAt: true,
          viewCount: true,
        },
      },
    },
  });
}
```

**Espejo SQL:**

```sql
SELECT u."name", p."title"
FROM "User" u
LEFT JOIN "Post" p ON u."id" = p."authorId";
```

---

### 💡 Desafíos Extra - Nivel 8

1. **Include vs Select**: Si haces un `select` que incluye una relación (como en `8.1`), ¿puedes usar también `include` en la misma query? Intenta probarlo en el código.
2. **Payload Size**: Compara el tamaño en bytes de la respuesta de `7.3` (con `include`) vs `8.3` (con `select`). ¿Ves la diferencia de peso?
3. **Renombrado**: Investiga si Prisma permite cambiar el nombre del campo en el JSON resultante (como un `AS` en SQL) usando solo `select`. (Pista: Prisma no lo permite directamente, se hace en el service).

---

### 📂 **8.4 | Select anidado (posts y comentarios)**

---

- **Método del controlador:** `findUsersSelectNested()`
- **Endpoint:** `GET /practice/select/users-nested`
- **Descripción:** Select en múltiples niveles: Usuario → Posts → Comentarios
- **Concepto:** Optimización de queries profundos

```bash
curl http://localhost:3000/practice/select/users-nested
```

**Código del Controlador:**

```typescript
@Get('select/users-nested')
findUsersSelectNested() {
  return this.practiceService.findUsersSelectNested();
}
```

**Código del Servicio:**

```typescript
findUsersSelectNested() {
  return this.prisma.user.findMany({
    select: {
      id: true,
      name: true,
      posts: {
        select: {
          id: true,
          title: true,
          comments: {
            select: {
              content: true,
              authorName: true,
              createdAt: true,
            },
          },
        },
      },
    },
  });
}
```

---

---

### 📂 **8.5 | Usuarios con posts publicados (select)**

---

- **Método del controlador:** `findUsersWithPublishedPostsSelect()`
- **Endpoint:** `GET /practice/select/users-published-posts`
- **Descripción:** Select + where en relación
- **Concepto:** Combinar select con filtros

```bash
curl http://localhost:3000/practice/select/users-published-posts
```

**Código del Controlador:**

```typescript
@Get('select/users-published-posts')
findUsersWithPublishedPostsSelect() {
  return this.practiceService.findUsersWithPublishedPostsSelect();
}
```

**Código del Servicio:**

```typescript
findUsersWithPublishedPostsSelect() {
  return this.prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      posts: {
        where: {
          published: true,
        },
        select: {
          title: true,
          viewCount: true,
          createdAt: true,
        },
      },
    },
  });
}
```

---

---

### 📂 **8.6 | Usuarios con posts y conteo**

---

- **Método del controlador:** `findUsersWithPostsAndCount()`
- **Endpoint:** `GET /practice/select/users-posts-count`
- **Descripción:** Combina \_count con datos reales limitados
- **Concepto:** Estadísticas + preview de datos

```bash
curl http://localhost:3000/practice/select/users-posts-count
```

**Código del Controlador:**

```typescript
@Get('select/users-posts-count')
findUsersWithPostsAndCount() {
  return this.practiceService.findUsersWithPostsAndCount();
}
```

**Código del Servicio:**

```typescript
findUsersWithPostsAndCount() {
  return this.prisma.user.findMany({
    select: {
      id: true,
      name: true,
      _count: {
        select: {
          posts: true,
        },
      },
      posts: {
        select: {
          id: true,
          title: true,
          published: true,
        },
        take: 5,
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
  });
}
```

---

---

### 📂 **8.7 | Posts con nombres de categorías**

---

- **Método del controlador:** `findPostsWithCategoryNames()`
- **Endpoint:** `GET /practice/select/posts-category-names`
- **Descripción:** Solo nombres de categorías en many-to-many
- **Concepto:** Simplificar relaciones complejas

```bash
curl http://localhost:3000/practice/select/posts-category-names
```

**Código del Controlador:**

```typescript
@Get('select/posts-category-names')
findPostsWithCategoryNames() {
  return this.practiceService.findPostsWithCategoryNames();
}
```

**Código del Servicio:**

```typescript
findPostsWithCategoryNames() {
  return this.prisma.post.findMany({
    select: {
      id: true,
      title: true,
      postCategories: {
        select: {
          category: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  });
}
```

---

---

### 📂 **8.8 | Vista de lista optimizada de posts**

---

- **Método del controlador:** `findPostsListView()`
- **Endpoint:** `GET /practice/select/posts-list`
- **Descripción:** Query optimizado para mostrar lista de posts
- **Concepto:** Performance en vistas de lista

```bash
curl http://localhost:3000/practice/select/posts-list
```

**Código del Controlador:**

```typescript
@Get('select/posts-list')
findPostsListView() {
  return this.practiceService.findPostsListView();
}
```

**Código del Servicio:**

```typescript
findPostsListView() {
  return this.prisma.post.findMany({
    where: {
      published: true,
    },
    select: {
      id: true,
      title: true,
      viewCount: true,
      createdAt: true,
      author: {
        select: {
          name: true,
        },
      },
      _count: {
        select: {
          comments: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}
```

---

---

### 📂 **8.9 | Detalle completo de post**

---

- **Método del controlador:** `findPostDetail()`
- **Endpoint:** `GET /practice/select/post/:id/detail`
- **Descripción:** Toda la información necesaria para vista detalle
- **Concepto:** Query para página de detalle

```bash
curl http://localhost:3000/practice/select/post/1/detail
```

**Código del Controlador:**

```typescript
@Get('select/post/:id/detail')
findPostDetail(@Param('id', ParseIntPipe) postId: number) {
  return this.practiceService.findPostDetail(postId);
}
```

**Código del Servicio:**

```typescript
findPostDetail(postId: number) {
  return this.prisma.post.findUnique({
    where: { id: postId },
    select: {
      id: true,
      title: true,
      content: true,
      viewCount: true,
      published: true,
      createdAt: true,
      updatedAt: true,
      author: {
        select: {
          id: true,
          name: true,
          email: true,
          profile: {
            select: {
              avatar: true,
              bio: true,
            },
          },
        },
      },
      comments: {
        select: {
          id: true,
          content: true,
          authorName: true,
          createdAt: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      },
      postCategories: {
        select: {
          category: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  });
}
```

---

---

### 📂 **8.12 | Usuario con estadísticas de posts**

---

- **Método del controlador:** `findUserWithStats()`
- **Endpoint:** `GET /practice/select/user/:id/stats`
- **Descripción:** Combina select con aggregate para estadísticas
- **Concepto:** Queries combinados para dashboards

```bash
curl http://localhost:3000/practice/select/user/1/stats
```

**Código del Controlador:**

```typescript
@Get('select/user/:id/stats')
findUserWithStats(@Param('id', ParseIntPipe) userId: number) {
  return this.practiceService.findUserWithStats(userId);
}
```

**Código del Servicio:**

```typescript
async findUserWithStats(userId: number) {
  const user = await this.prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      _count: {
        select: {
          posts: true,
        },
      },
    },
  });

  if (!user) {
    throw new NotFoundException(`User with ID ${userId} not found`);
  }

  const postStats = await this.prisma.post.aggregate({
    where: {
      authorId: userId,
      published: true,
    },
    _sum: { viewCount: true },
    _avg: { viewCount: true },
  });

  return {
    ...user,
    stats: {
      totalPosts: user._count.posts,
      totalViews: postStats._sum.viewCount || 0,
      avgViews: postStats._avg.viewCount || 0,
    },
  };
}
```

---

## NIVEL 9 - ESCRITURAS RELACIONADAS

**Sinopsis:** Creación y vinculación de múltiples registros en una sola transacción.

**Objetivos de aprendizaje:**

- Realizar inserciones anidadas (`nested create`) para modelos vinculados.
- Vincular registros existentes utilizando `connect`.
- Entender la atomicidad de las operaciones de escritura en Prisma.

**Métodos a enfocar:**

- `create`
- `connect`
- `connectOrCreate`

---

### 📂 **9.1 | Crear usuario con perfil (nested create)**

---

- **Método del controlador:** `createUserWithProfile()`
- **Endpoint:** `POST /practice/create/user-with-profile`
- **Descripción:** Realiza una inserción atómica de un usuario y su perfil asociado. Si falla una parte, no se crea nada (transaccionalidad integrada).
- **Body:**

```json
{
  "email": "nuevo@email.com",
  "name": "Nuevo Usuario",
  "bio": "Mi biografía",
  "avatar": "https://avatar.com/nuevo.jpg"
}
```

```bash
curl -X POST http://localhost:3000/practice/create/user-with-profile \
  -H "Content-Type: application/json" \
  -d '{"email":"nuevo@email.com","name":"Nuevo Usuario","bio":"Mi biografía"}'
```

**Código del Controlador:**

```typescript
@Post('create/user-with-profile')
createUserWithProfile(
  @Body() data: { email: string; name: string; bio: string; avatar?: string },
) {
  return this.practiceService.createUserWithProfile(data);
}
```

**Código del Servicio:**

```typescript
createUserWithProfile(data: {
  email: string;
  name: string;
  bio: string;
  avatar?: string;
}) {
  return this.prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      profile: {
        create: {
          bio: data.bio,
          avatar: data.avatar,
        },
      },
    },
    include: {
      profile: true,
    },
  });
}
```

**Espejo SQL (Transaccional):**

```sql
BEGIN TRANSACTION;
INSERT INTO "User" ("email", "name") VALUES ('nuevo@email.com', 'Nuevo Usuario');
-- Obtener ID generado (ej: 28)
INSERT INTO "Profile" ("bio", "userId") VALUES ('Mi biografía', 28);
COMMIT;
```

---

### 💡 Desafíos Extra - Nivel 9

1. **Fallo en Cascada**: ¿Qué pasa si el `email` del usuario ya existe pero el perfil es válido? ¿Se crea el perfil? Investiga la atomicidad de Prisma.
2. **Varios a la vez**: Intenta crear un comando `curl` para el endpoint `9.3` que cree un usuario con 3 posts diferentes en una sola llamada.
3. **ConnectOrCreate**: Investiga cuándo es útil usar `connectOrCreate` vs un simple `connect`. (Pista: Es ideal para categorías o tags).

---

### 📂 **9.2 | Crear post para usuario existente**

---

- **Método del controlador:** `createPostForUser()`
- **Endpoint:** `POST /practice/create/post/:userId`
- **Descripción:** Conecta post nuevo a usuario existente (connect)
- **Concepto:** Asociar a registro existente
- **Body:**

```json
{
  "title": "Mi nuevo post",
  "content": "Contenido del post",
  "published": true
}
```

```bash
curl -X POST http://localhost:3000/practice/create/post/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Mi nuevo post","content":"Contenido","published":true}'
```

**Código del Controlador:**

```typescript
@Post('create/post/:userId')
createPostForUser(
  @Param('userId', ParseIntPipe) userId: number,
  @Body()
  data: {
    title: string;
    content: string;
    published?: boolean;
  },
) {
  return this.practiceService.createPostForUser(userId, data);
}
```

**Código del Servicio:**

```typescript
createPostForUser(
  userId: number,
  data: {
    title: string;
    content: string;
    published?: boolean;
  },
) {
  return this.prisma.post.create({
    data: {
      title: data.title,
      content: data.content,
      published: data.published || false,
      author: {
        connect: { id: userId },
      },
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
}
```

---

---

### 📂 **9.3 | Crear usuario con posts**

---

- **Método del controlador:** `createUserWithPosts()`
- **Endpoint:** `POST /practice/create/user-with-posts`
- **Descripción:** Crea usuario con múltiples posts (nested create array)
- **Concepto:** One-to-many en creación
- **Body:**

```json
{
  "email": "autor@email.com",
  "name": "Nuevo Autor",
  "posts": [
    { "title": "Post 1", "content": "Contenido 1" },
    { "title": "Post 2", "content": "Contenido 2" }
  ]
}
```

```bash
curl -X POST http://localhost:3000/practice/create/user-with-posts \
  -H "Content-Type: application/json" \
  -d '{"email":"autor@email.com","name":"Nuevo Autor","posts":[{"title":"Post 1","content":"Contenido 1"}]}'
```

**Código del Controlador:**

```typescript
@Post('create/user-with-posts')
createUserWithPosts(
  @Body()
  data: {
    email: string;
    name: string;
    posts: Array<{ title: string; content: string }>;
  },
) {
  return this.practiceService.createUserWithPosts(data);
}
```

**Código del Servicio:**

```typescript
createUserWithPosts(data: {
  email: string;
  name: string;
  posts: Array<{ title: string; content: string }>;
}) {
  return this.prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      posts: {
        create: data.posts,
      },
    },
    include: {
      posts: true,
    },
  });
}
```

---

---

### 📂 **9.4 | Crear post con comentarios**

---

- **Método del controlador:** `createPostWithComments()`
- **Endpoint:** `POST /practice/create/post-with-comments/:userId`
- **Descripción:** Post con comentarios en cascada
- **Concepto:** Nested create en cadena
- **Body:**

```json
{
  "title": "Post con comentarios",
  "content": "Contenido",
  "comments": [
    { "content": "Gran post!", "authorName": "Juan" },
    { "content": "Muy útil", "authorName": "María" }
  ]
}
```

```bash
curl -X POST http://localhost:3000/practice/create/post-with-comments/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Post con comentarios","content":"Contenido","comments":[{"content":"Excelente!","authorName":"Pedro"}]}'
```

**Código del Controlador:**

```typescript
@Post('create/post-with-comments/:userId')
createPostWithComments(
  @Param('userId', ParseIntPipe) userId: number,
  @Body()
  data: {
    title: string;
    content: string;
    comments: Array<{ content: string; authorName: string }>;
  },
) {
  return this.practiceService.createPostWithComments(userId, data);
}
```

**Código del Servicio:**

```typescript
createPostWithComments(
  userId: number,
  data: {
    title: string;
    content: string;
    comments: Array<{ content: string; authorName: string }>;
  },
) {
  return this.prisma.post.create({
    data: {
      title: data.title,
      content: data.content,
      authorId: userId,
      comments: {
        create: data.comments,
      },
    },
    include: {
      comments: true,
    },
  });
}
```

---

---

### 📂 **9.5 | Crear post con categorías (many-to-many)**

---

- **Método del controlador:** `createPostWithCategories()`
- **Endpoint:** `POST /practice/create/post-with-categories/:userId`
- **Descripción:** Post conectado a categorías existentes
- **Concepto:** Many-to-many en creación
- **Body:**

```json
{
  "title": "Post categorizado",
  "content": "Contenido",
  "categoryIds": [1, 2, 4]
}
```

```bash
curl -X POST http://localhost:3000/practice/create/post-with-categories/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Post categorizado","content":"Contenido","categoryIds":[1,2]}'
```

**Código del Controlador:**

```typescript
@Post('create/post-with-categories/:userId')
createPostWithCategories(
  @Param('userId', ParseIntPipe) userId: number,
  @Body()
  data: {
    title: string;
    content: string;
    categoryIds: number[];
  },
) {
  return this.practiceService.createPostWithCategories(userId, data);
}
```

**Código del Servicio:**

```typescript
createPostWithCategories(
  userId: number,
  data: {
    title: string;
    content: string;
    categoryIds: number[];
  },
) {
  return this.prisma.post.create({
    data: {
      title: data.title,
      content: data.content,
      authorId: userId,
      postCategories: {
        create: data.categoryIds.map((categoryId) => ({
          category: {
            connect: { id: categoryId },
          },
        })),
      },
    },
    include: {
      postCategories: {
        include: {
          category: true,
        },
      },
    },
  });
}
```

---

## NIVEL 10 - ACTUALIZAR CON RELACIONES

Métodos para modificar relaciones existentes.

---

### 📂 **10.1 | Agregar perfil a usuario**

---

- **Método del controlador:** `addProfileToUser()`
- **Endpoint:** `PATCH /practice/update/user/:id/add-profile`
- **Descripción:** Crea perfil para usuario que no lo tiene
- **Concepto:** Create en update (nested create)
- **Body:**

```json
{
  "bio": "Nueva biografía",
  "avatar": "https://avatar.com/user.jpg"
}
```

```bash
curl -X PATCH http://localhost:3000/practice/update/user/6/add-profile \
  -H "Content-Type: application/json" \
  -d '{"bio":"Nueva biografía"}'
```

**Código del Controlador:**

```typescript
@Patch('update/user/:id/add-profile')
addProfileToUser(
  @Param('id', ParseIntPipe) userId: number,
  @Body() data: { bio: string; avatar?: string },
) {
  return this.practiceService.addProfileToUser(userId, data);
}
```

**Código del Servicio:**

```typescript
addProfileToUser(
  userId: number,
  data: {
    bio: string;
    avatar?: string;
  },
) {
  return this.prisma.user.update({
    where: { id: userId },
    data: {
      profile: {
        create: data,
      },
    },
    include: {
      profile: true,
    },
  });
}
```

---

---

### 📂 **10.2 | Actualizar perfil existente**

---

- **Método del controlador:** `updateUserProfile()`
- **Endpoint:** `PATCH /practice/update/user/:id/profile`
- **Descripción:** Modifica perfil existente
- **Concepto:** Update en relación (nested update)
- **Body:**

```json
{
  "bio": "Biografía actualizada",
  "avatar": "https://avatar.com/new.jpg"
}
```

```bash
curl -X PATCH http://localhost:3000/practice/update/user/1/profile \
  -H "Content-Type: application/json" \
  -d '{"bio":"Biografía actualizada"}'
```

**Código del Controlador:**

```typescript
@Patch('update/user/:id/profile')
updateUserProfile(
  @Param('id', ParseIntPipe) userId: number,
  @Body() data: { bio?: string; avatar?: string },
) {
  return this.practiceService.updateUserProfile(userId, data);
}
```

**Código del Servicio:**

```typescript
updateUserProfile(
  userId: number,
  data: {
    bio?: string;
    avatar?: string;
  },
) {
  return this.prisma.user.update({
    where: { id: userId },
    data: {
      profile: {
        update: data,
      },
    },
    include: {
      profile: true,
    },
  });
}
```

---

---

### 📂 **10.3 | Upsert perfil (crear o actualizar)**

---

- **Método del controlador:** `upsertUserProfile()`
- **Endpoint:** `PUT /practice/update/user/:id/profile`
- **Descripción:** Intenta actualizar el perfil si existe, de lo contrario lo crea; garantizando que la relación esté siempre presente (idempotencia).
- **Concepto:** `upsert` en el contexto de relaciones.
- **Body:**

```json
{
  "bio": "Biografía",
  "avatar": "https://avatar.com/user.jpg"
}
```

```bash
curl -X PUT http://localhost:3000/practice/update/user/7/profile \
  -H "Content-Type: application/json" \
  -d '{"bio":"Biografía upsert"}'
```

**Código del Controlador:**

```typescript
@Put('update/user/:id/profile')
upsertUserProfile(
  @Param('id', ParseIntPipe) userId: number,
  @Body() data: { bio: string; avatar?: string },
) {
  return this.practiceService.upsertUserProfile(userId, data);
}
```

**Código del Servicio:**

```typescript
upsertUserProfile(
  userId: number,
  data: {
    bio: string;
    avatar?: string;
  },
) {
  return this.prisma.user.update({
    where: { id: userId },
    data: {
      profile: {
        upsert: {
          create: data,
          update: data,
        },
      },
    },
    include: {
      profile: true,
    },
  });
}
```

---

---

### 📂 **10.4 | Agregar comentario a post**

---

- **Método del controlador:** `addCommentToPost()`
- **Endpoint:** `POST /practice/update/post/:id/comment`
- **Descripción:** Agrega comentario a post existente
- **Concepto:** Append en one-to-many
- **Body:**

```json
{
  "content": "Excelente artículo!",
  "authorName": "Carlos"
}
```

```bash
curl -X POST http://localhost:3000/practice/update/post/1/comment \
  -H "Content-Type: application/json" \
  -d '{"content":"Gran post!","authorName":"Ana"}'
```

**Código del Controlador:**

```typescript
@Post('update/post/:id/comment')
addCommentToPost(
  @Param('id', ParseIntPipe) postId: number,
  @Body() data: { content: string; authorName: string },
) {
  return this.practiceService.addCommentToPost(postId, data);
}
```

**Código del Servicio:**

```typescript
addCommentToPost(
  postId: number,
  data: {
    content: string;
    authorName: string;
  },
) {
  return this.prisma.post.update({
    where: { id: postId },
    data: {
      comments: {
        create: data,
      },
    },
    include: {
      comments: {
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
  });
}
```

---

---

### 📂 **10.5 | Agregar categorías a post**

---

- **Método del controlador:** `addCategoriesToPost()`
- **Endpoint:** `POST /practice/update/post/:id/categories`
- **Descripción:** Asocia categorías adicionales a un post existente. Similar a `attach` en Laravel.
- **Concepto:** Inserción en tabla intermedia (many-to-many).
- **Body:**

```json
{
  "categoryIds": [3, 5]
}
```

```bash
curl -X POST http://localhost:3000/practice/update/post/1/categories \
  -H "Content-Type: application/json" \
  -d '{"categoryIds":[3,5]}'
```

**Código del Controlador:**

```typescript
@Post('update/post/:id/categories')
addCategoriesToPost(
  @Param('id', ParseIntPipe) postId: number,
  @Body() data: { categoryIds: number[] },
) {
  return this.practiceService.addCategoriesToPost(postId, data.categoryIds);
}
```

**Código del Servicio:**

```typescript
addCategoriesToPost(postId: number, categoryIds: number[]) {
  return this.prisma.post.update({
    where: { id: postId },
    data: {
      postCategories: {
        create: categoryIds.map((categoryId) => ({
          categoryId: categoryId,
        })),
      },
    },
    include: {
      postCategories: {
        include: {
          category: true,
        },
      },
    },
  });
}
```

---

---

### 📂 **10.6 | Eliminar categoría de post**

---

- **Método del controlador:** `removeCategoryFromPost()`
- **Endpoint:** `DELETE /practice/update/post/:postId/category/:categoryId`
- **Descripción:** Desasocia una categoría específica de un post. Similar a `detach` en Laravel.
- **Concepto:** Eliminación en tabla intermedia.

```bash
curl -X DELETE http://localhost:3000/practice/update/post/1/category/2
```

**Código del Controlador:**

```typescript
@Delete('update/post/:postId/category/:categoryId')
removeCategoryFromPost(
  @Param('postId', ParseIntPipe) postId: number,
  @Param('categoryId', ParseIntPipe) categoryId: number,
) {
  return this.practiceService.removeCategoryFromPost(postId, categoryId);
}
```

**Código del Servicio:**

```typescript
removeCategoryFromPost(postId: number, categoryId: number) {
  return this.prisma.postCategory.deleteMany({
    where: {
      postId: postId,
      categoryId: categoryId,
    },
  });
}
```

---

---

### 📂 **10.7 | Reemplazar categorías de post**

---

- **Método del controlador:** `replacePostCategories()`
- **Endpoint:** `PUT /practice/update/post/:id/categories`
- **Descripción:** Elimina todas las categorías actuales y agrega nuevas (similar a sync en Laravel)
- **Concepto:** Replace en many-to-many
- **Body:**

```json
{
  "categoryIds": [1, 4]
}
```

```bash
curl -X PUT http://localhost:3000/practice/update/post/1/categories \
  -H "Content-Type: application/json" \
  -d '{"categoryIds":[1,4]}'
```

**Código del Controlador:**

```typescript
@Put('update/post/:id/categories')
replacePostCategories(
  @Param('id', ParseIntPipe) postId: number,
  @Body() data: { categoryIds: number[] },
) {
  return this.practiceService.replacePostCategories(postId, data.categoryIds);
}
```

**Código del Servicio:**

```typescript
async replacePostCategories(postId: number, categoryIds: number[]) {
  return this.prisma.$transaction(async (tx) => {
    await tx.postCategory.deleteMany({
      where: { postId },
    });

    await tx.postCategory.createMany({
      data: categoryIds.map((categoryId) => ({
        postId,
        categoryId,
      })),
    });

    return tx.post.findUnique({
      where: { id: postId },
      include: {
        postCategories: {
          include: {
            category: true,
          },
        },
      },
    });
  });
}
```

---

---

### 📂 **10.11 | Incrementar views de post**

---

- **Método del controlador:** `incrementPostViews()`
- **Endpoint:** `POST /practice/update/post/:id/increment-views`
- **Descripción:** Incremento atómico de contador
- **Concepto:** Operaciones atómicas en campos numéricos

```bash
curl -X POST http://localhost:3000/practice/update/post/1/increment-views
```

**Código del Controlador:**

```typescript
@Post('update/post/:id/increment-views')
incrementPostViews(@Param('id', ParseIntPipe) postId: number) {
  return this.practiceService.incrementPostViews(postId);
}
```

**Código del Servicio:**

```typescript
incrementPostViews(postId: number) {
  return this.prisma.post.update({
    where: { id: postId },
    data: {
      viewCount: {
        increment: 1,
      },
    },
  });
}
```

---

## COMPARACIÓN: PRISMA VS LARAVEL ELOQUENT

### Contexto

Si vienes de Laravel, notarás que Prisma maneja las relaciones many-to-many de forma diferente. Aquí una comparación detallada:

### Laravel Eloquent - Métodos para Many-to-Many

En Laravel, los métodos `attach`, `detach`, `sync` y `toggle` son **específicos para relaciones many-to-many**:

```php
// LARAVEL
$post->categories()->attach([1, 2, 3]);      // Agregar
$post->categories()->detach([1]);            // Quitar específica
$post->categories()->detach();               // Quitar todas
$post->categories()->sync([1, 2, 3]);        // Reemplazar
$post->categories()->toggle([1, 2, 3]);      // Alternar
```

### Prisma - connect/disconnect

En Prisma, `connect` y `disconnect` **funcionan para TODOS los tipos de relaciones**, no solo many-to-many:

#### One-to-One

```typescript
// Conectar perfil existente a usuario
await prisma.user.update({
  where: { id: 1 },
  data: {
    profile: {
      connect: { id: 5 }, // ONE registro
    },
  },
});

// Desconectar perfil
await prisma.user.update({
  where: { id: 1 },
  data: {
    profile: {
      disconnect: true, // Booleano en one-to-one
    },
  },
});
```

#### One-to-Many

```typescript
// Conectar posts existentes a usuario
await prisma.user.update({
  where: { id: 1 },
  data: {
    posts: {
      connect: [{ id: 10 }, { id: 11 }],
    },
  },
});

// Desconectar posts
await prisma.user.update({
  where: { id: 1 },
  data: {
    posts: {
      disconnect: [{ id: 10 }],
    },
  },
});
```

#### Many-to-Many (más parecido a Laravel)

```typescript
// EQUIVALENTE A: $post->categories()->attach([1,2,3])
await prisma.post.update({
  where: { id: 1 },
  data: {
    postCategories: {
      create: [{ categoryId: 1 }, { categoryId: 2 }, { categoryId: 3 }],
    },
  },
});

// EQUIVALENTE A: $post->categories()->detach([1,2])
await prisma.postCategory.deleteMany({
  where: {
    postId: 1,
    categoryId: { in: [1, 2] },
  },
});

// EQUIVALENTE A: $post->categories()->sync([1,2,3])
await prisma.$transaction(async (tx) => {
  // 1. Eliminar todas las existentes
  await tx.postCategory.deleteMany({
    where: { postId: 1 },
  });

  // 2. Crear las nuevas
  await tx.postCategory.createMany({
    data: [
      { postId: 1, categoryId: 1 },
      { postId: 1, categoryId: 2 },
      { postId: 1, categoryId: 3 },
    ],
  });
});
```

### Tabla Comparativa

| Operación              | Laravel Eloquent  | Prisma                              | Alcance      |
| ---------------------- | ----------------- | ----------------------------------- | ------------ |
| **Agregar**            | `attach([1,2,3])` | `create` en tabla intermedia        | Many-to-many |
| **Quitar específico**  | `detach([1,2])`   | `deleteMany` en tabla intermedia    | Many-to-many |
| **Quitar todas**       | `detach()`        | `deleteMany({ where: { postId } })` | Many-to-many |
| **Reemplazar**         | `sync([1,2,3])`   | `$transaction` con delete + create  | Many-to-many |
| **Alternar**           | `toggle([1,2,3])` | Lógica manual con verificación      | Many-to-many |
| **Conectar existente** | No existe         | `connect: { id: 1 }`                | **Todas**    |
| **Desconectar**        | No existe         | `disconnect: true` o `{ id: 1 }`    | **Todas**    |

### Ventajas y Desventajas

**Laravel (attach/detach/sync):**

- ✅ Sintaxis más simple para many-to-many
- ✅ `attach([1,2,3])` es más corto y directo
- ✅ Métodos específicos bien definidos
- ❌ Solo funciona para many-to-many

**Prisma (connect/disconnect):**

- ✅ Funciona en TODAS las relaciones
- ✅ Type-safe con TypeScript
- ✅ Más explícito sobre qué hace
- ❌ Más verbose para many-to-many
- ❌ Requiere trabajar con tabla intermedia manualmente

### Creando Helpers estilo Laravel

Puedes crear tus propios métodos helper para simplificar:

```typescript
// En un servicio base o helper
class RelationHelpers {
  constructor(private prisma: PrismaService) {}

  // Imitar attach de Laravel
  async attach(postId: number, categoryIds: number[]) {
    return this.prisma.postCategory.createMany({
      data: categoryIds.map((categoryId) => ({
        postId,
        categoryId,
      })),
      skipDuplicates: true,
    });
  }

  // Imitar detach de Laravel
  async detach(postId: number, categoryIds?: number[]) {
    return this.prisma.postCategory.deleteMany({
      where: {
        postId,
        ...(categoryIds && { categoryId: { in: categoryIds } }),
      },
    });
  }

  // Imitar sync de Laravel
  async sync(postId: number, categoryIds: number[]) {
    return this.prisma.$transaction(async (tx) => {
      await tx.postCategory.deleteMany({ where: { postId } });
      await tx.postCategory.createMany({
        data: categoryIds.map((categoryId) => ({ postId, categoryId })),
      });
    });
  }

  // Imitar toggle de Laravel
  async toggle(postId: number, categoryIds: number[]) {
    const current = await this.prisma.postCategory.findMany({
      where: { postId },
      select: { categoryId: true },
    });

    const currentIds = current.map((c) => c.categoryId);
    const toAdd = categoryIds.filter((id) => !currentIds.includes(id));
    const toRemove = currentIds.filter((id) => categoryIds.includes(id));

    return this.prisma.$transaction(async (tx) => {
      if (toRemove.length > 0) {
        await tx.postCategory.deleteMany({
          where: { postId, categoryId: { in: toRemove } },
        });
      }
      if (toAdd.length > 0) {
        await tx.postCategory.createMany({
          data: toAdd.map((categoryId) => ({ postId, categoryId })),
        });
      }
    });
  }
}

// Uso:
await helpers.attach(1, [1, 2, 3]); // Como Laravel
await helpers.detach(1, [1, 2]); // Como Laravel
await helpers.sync(1, [4, 5, 6]); // Como Laravel
await helpers.toggle(1, [1, 2, 3]); // Como Laravel
```

---

## CONCEPTOS CLAVE DE RELACIONES

### Include vs Select

**Include** - Trae TODOS los campos de las relaciones:

```typescript
// Trae todo de User + todo de Profile
include: {
  profile: true;
}
```

**Select** - Solo campos específicos:

```typescript
// Solo ciertos campos de User + ciertos de Profile
select: {
  id: true,
  name: true,
  profile: {
    select: {
      bio: true
    }
  }
}
```

**¿Cuándo usar cada uno?**

- **Include**: Desarrollo rápido, cuando necesitas todos los datos
- **Select**: Producción, optimización, cuando quieres minimizar payload

### Nested Operations (Operaciones Anidadas)

Prisma permite operaciones anidadas en relaciones:

```typescript
// Create anidado
user.create({
  data: {
    email: '...',
    profile: {
      create: { bio: '...' }, // Crea perfil al crear usuario
    },
  },
});

// Update anidado
user.update({
  where: { id: 1 },
  data: {
    profile: {
      update: { bio: '...' }, // Actualiza perfil al actualizar usuario
      // O también:
      upsert: {
        create: { bio: '...' },
        update: { bio: '...' },
      },
    },
  },
});
```

### Transacciones

Para operaciones que requieren múltiples pasos:

```typescript
await prisma.$transaction(async (tx) => {
  const user = await tx.user.create({ ... });
  const post = await tx.post.create({ ... });
  const comment = await tx.comment.create({ ... });
  // Todo o nada - se hace rollback si algo falla
});
```

### onDelete Cascade

En el schema, `onDelete: Cascade` significa:

- Si eliminas un User, se eliminan automáticamente sus Posts
- Si eliminas un Post, se eliminan automáticamente sus Comments
- Evita registros huérfanos

```prisma
model Post {
  author User @relation(fields: [authorId], references: [id], onDelete: Cascade)
}
```

### Optimización de Queries

**Problema N+1:**

```typescript
// ❌ MAL - N+1 queries
const users = await prisma.user.findMany();
for (const user of users) {
  const posts = await prisma.post.findMany({ where: { authorId: user.id } });
}

// ✅ BIEN - 1 query
const users = await prisma.user.findMany({
  include: { posts: true },
});
```

**Seleccionar solo lo necesario:**

```typescript
// ❌ Trae demasiados datos
const posts = await prisma.post.findMany({
  include: {
    author: true, // Todos los campos del autor
    comments: true, // Todos los comentarios
  },
});

// ✅ Solo lo necesario
const posts = await prisma.post.findMany({
  select: {
    id: true,
    title: true,
    author: {
      select: { name: true }, // Solo el nombre
    },
    _count: {
      select: { comments: true }, // Solo el conteo
    },
  },
});
```

---

## RESUMEN DE OPERACIONES

### Lectura (Read)

| Operación             | Uso                        |
| --------------------- | -------------------------- |
| `include`             | Trae relaciones completas  |
| `select`              | Campos específicos         |
| `where` en relación   | Filtrar datos relacionados |
| `orderBy` en relación | Ordenar datos relacionados |
| `take` en relación    | Limitar datos relacionados |
| `_count`              | Contar sin traer datos     |

### Escritura (Write)

| Operación       | Uso                  |
| --------------- | -------------------- |
| `create` nested | Crear con relaciones |
| `connect`       | Asociar a existente  |
| `disconnect`    | Desasociar           |
| `update` nested | Actualizar relación  |
| `upsert` nested | Crear o actualizar   |
| `delete` nested | Eliminar relación    |
| `createMany`    | Múltiples a la vez   |
| `$transaction`  | Operaciones atómicas |

### Many-to-Many específico

| Operación  | Prisma                 | Laravel Equivalente |
| ---------- | ---------------------- | ------------------- |
| Agregar    | `create` en intermedia | `attach()`          |
| Quitar     | `deleteMany`           | `detach()`          |
| Reemplazar | `transaction`          | `sync()`            |
| Alternar   | Lógica manual          | `toggle()`          |

---

## MIGRACIÓN DESDE LARAVEL

Si vienes de Laravel y extrañas `attach/detach/sync`:

1. **Crea helpers** como se mostró arriba
2. **Usa transacciones** para operaciones complejas
3. **Aprovecha TypeScript** para type safety
4. **Trabaja con la tabla intermedia** directamente cuando sea necesario

**Patrón recomendado:**

```typescript
// Crear un servicio de relaciones
@Injectable()
export class PostCategoryService {
  constructor(private prisma: PrismaService) {}

  async attach(postId: number, categoryIds: number[]) {
    return this.prisma.postCategory.createMany({
      data: categoryIds.map((id) => ({ postId, categoryId: id })),
      skipDuplicates: true,
    });
  }

  async detach(postId: number, categoryIds?: number[]) {
    return this.prisma.postCategory.deleteMany({
      where: {
        postId,
        ...(categoryIds && { categoryId: { in: categoryIds } }),
      },
    });
  }

  async sync(postId: number, categoryIds: number[]) {
    await this.detach(postId);
    return this.attach(postId, categoryIds);
  }
}
```

---

## NOTAS FINALES

- **Include** es conveniente pero puede traer datos innecesarios
- **Select** requiere más código pero optimiza el payload
- **Connect** funciona en todas las relaciones, no solo many-to-many
- **Transacciones** garantizan atomicidad en operaciones complejas
- **onDelete Cascade** mantiene integridad referencial
- Prisma es más **explícito** que Laravel pero también más **type-safe**

---

**Próximo nivel:** Filtrar desde relaciones y consultas avanzadas con múltiples joins.

# Documentación de Endpoints - Practice API (Niveles Avanzados)

---

## NIVEL 11 - FILTRADO POR RELACIONES (RELATIONAL FILTERS)

**Sinopsis:** Segmentación de datos basada en propiedades de sus modelos asociados.

**Objetivos de aprendizaje:**

- Filtrar registros utilizando cuantificadores (`some`, `every`, `none`).
- Aplicar condiciones de búsqueda que atraviesen múltiples capas de relación.
- Diferenciar entre la existencia parcial y total de registros relacionados.

**Métodos a enfocar:**

- `some`
- `every`
- `none`
- `is`
- `isNot`

### Operadores de Relación

Prisma proporciona operadores especiales para filtrar por relaciones:

| Operador | Descripción                      | Ejemplo de Uso                                      |
| -------- | -------------------------------- | --------------------------------------------------- |
| `some`   | Al menos uno cumple la condición | Usuarios con **al menos un** post publicado         |
| `none`   | Ninguno cumple la condición      | Usuarios **sin ningún** post                        |
| `every`  | Todos cumplen la condición       | Usuarios donde **todos** sus posts están publicados |
| `is`     | La relación one-to-one cumple    | Usuario **con** perfil                              |
| `isNot`  | La relación one-to-one no cumple | Usuario **sin** perfil                              |

---

---

### 📂 **11.1 | Usuarios que tienen posts (some)**

---

- **Método del controlador:** `findUsersWithAnyPost()`
- **Endpoint:** `GET /practice/filter/users-with-posts`
- **Descripción:** Retorna usuarios que tengan al menos un post (independientemente de su contenido).
- **Concepto:** Cuantificador `some`.

```bash
curl http://localhost:3000/practice/filter/users-with-posts
```

**Código del Controlador:**

```typescript
@Get('filter/users-with-posts')
findUsersWithAnyPost() {
  return this.practiceService.findUsersWithAnyPost();
}
```

**Código del Servicio:**

```typescript
findUsersWithAnyPost() {
  return this.prisma.user.findMany({
    where: {
      posts: {
        some: {}, // "some" = al menos uno
      },
    },
  });
}
```

**Query Prisma:**

```typescript
where: {
  posts: {
    some: {
    } // Al menos un post (cualquiera)
  }
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" u
WHERE EXISTS (
  SELECT 1 FROM "Post" p WHERE p."authorId" = u."id"
);
```

---

---

### 📂 **11.2 | Usuarios sin posts**

---

- **Método del controlador:** `findUsersWithoutPosts()`
- **Endpoint:** `GET /practice/filter/users-without-posts`
- **Descripción:** Usuarios que NO tienen ningún post (operador `none`)
- **Concepto:** Filtrar por ausencia de relación

```bash
curl http://localhost:3000/practice/filter/users-without-posts
```

**Código del Controlador:**

```typescript
@Get('filter/users-without-posts')
findUsersWithoutPosts() {
  return this.practiceService.findUsersWithoutPosts();
}
```

**Código del Servicio:**

```typescript
findUsersWithoutPosts() {
  return this.prisma.user.findMany({
    where: {
      posts: {
        none: {}, // "none" = ninguno
      },
    },
  });
}
```

**Query Prisma:**

```typescript
where: {
  posts: {
    none: {
    } // Ningún post
  }
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" u
WHERE NOT EXISTS (
  SELECT 1 FROM "Post" p WHERE p."authorId" = u."id"
);
```

---

---

### 📂 **11.3 | Usuarios con al menos un post publicado**

---

- **Método del controlador:** `findUsersWithPublishedPost()`
- **Endpoint:** `GET /practice/filter/users-with-published-post`
- **Descripción:** Usuarios con `some` post donde `published = true`
- **Concepto:** Filtrar por condición específica en relación

```bash
curl http://localhost:3000/practice/filter/users-with-published-post
```

**Código del Controlador:**

```typescript
@Get('filter/users-with-published-post')
findUsersWithPublishedPost() {
  return this.practiceService.findUsersWithPublishedPost();
}
```

**Código del Servicio:**

```typescript
findUsersWithPublishedPost() {
  return this.prisma.user.findMany({
    where: {
      posts: {
        some: {
          published: true,
        },
      },
    },
  });
}
```

**Query Prisma:**

```typescript
where: {
  posts: {
    some: {
      published: true; // Al menos un post publicado
    }
  }
}
```

**Espejo SQL:**

```sql
SELECT * FROM "User" u
WHERE EXISTS (
  SELECT 1 FROM "Post" p
  WHERE p."authorId" = u."id" AND p."published" = 1
);
```

---

### 💡 Desafíos Extra - Nivel 11

1. **La paradoja de every**: ¿Qué devuelve `every` si un usuario NO tiene posts? Investiga por qué el resultado es un "true" vacante (vacuous truth).
2. **Filtros Negativos**: ¿Cómo buscarías usuarios que NO tengan ningún post con más de 1000 visitas (none)?
3. **Puntaje de Actividad**: Intenta diseñar una query que traiga usuarios que tengan al menos 3 posts Y que todos estén publicados. (Pista: Combina `some` con `_count` o lógica múltiple).

---

### 📂 **11.4 | Usuarios con posts populares (>200 views)**

---

- **Método del controlador:** `findUsersWithPopularPosts()`
- **Endpoint:** `GET /practice/filter/users-with-popular-posts`
- **Descripción:** Usuarios con posts que tienen más de 200 visualizaciones
- **Concepto:** Condición numérica en relación

```bash
curl http://localhost:3000/practice/filter/users-with-popular-posts
```

**Código del Controlador:**

```typescript
@Get('filter/users-with-popular-posts')
findUsersWithPopularPosts() {
  return this.practiceService.findUsersWithPopularPosts();
}
```

**Código del Servicio:**

```typescript
findUsersWithPopularPosts() {
  return this.prisma.user.findMany({
    where: {
      posts: {
        some: {
          viewCount: { gt: 200 },
        },
      },
    },
    include: {
      posts: {
        where: {
          viewCount: { gt: 200 },
        },
      },
    },
  });
}
```

**Query Prisma:**

```typescript
where: {
  posts: {
    some: {
      viewCount: {
        gt: 200;
      }
    }
  }
}
```

---

---

### 📂 **11.5 | Usuarios donde TODOS sus posts están publicados**

---

- **Método del controlador:** `findUsersWithAllPostsPublished()`
- **Endpoint:** `GET /practice/filter/users-all-posts-published`
- **Descripción:** Usa el operador `every` - todos los posts deben estar publicados
- **Concepto:** Condición universal en relaciones

```bash
curl http://localhost:3000/practice/filter/users-all-posts-published
```

**Código del Controlador:**

```typescript
@Get('filter/users-all-posts-published')
findUsersWithAllPostsPublished() {
  return this.practiceService.findUsersWithAllPostsPublished();
}
```

**Código del Servicio:**

```typescript
findUsersWithAllPostsPublished() {
  return this.prisma.user.findMany({
    where: {
      posts: {
        every: {
          published: true,
        },
      },
    },
  });
}
```

**Query Prisma:**

```typescript
where: {
  posts: {
    every: {
      published: true; // TODOS los posts publicados
    }
  }
}
```

**Nota importante:** Si un usuario NO tiene posts, también se incluye (vacío cumple `every`).

---

---

### 📂 **11.6 | Posts que tienen comentarios**

---

- **Método del controlador:** `findPostsHavingComments()`
- **Endpoint:** `GET /practice/filter/posts-with-comments`
- **Descripción:** Posts con al menos un comentario
- **Concepto:** Filtrar por relación anidada

```bash
curl http://localhost:3000/practice/filter/posts-with-comments
```

**Código del Controlador:**

```typescript
@Get('filter/posts-with-comments')
findPostsHavingComments() {
  return this.practiceService.findPostsHavingComments();
}
```

**Código del Servicio:**

```typescript
findPostsHavingComments() {
  return this.prisma.post.findMany({
    where: {
      comments: {
        some: {},
      },
    },
  });
}
```

---

---

### 📂 **11.7 | Posts sin comentarios**

---

- **Método del controlador:** `findPostsWithoutCommentsList()`
- **Endpoint:** `GET /practice/filter/posts-without-comments`
- **Descripción:** Posts sin ningún comentario (útil para detectar bajo engagement)
- **Concepto:** Ausencia de relación anidada

```bash
curl http://localhost:3000/practice/filter/posts-without-comments
```

**Código del Controlador:**

```typescript
@Get('filter/posts-without-comments')
findPostsWithoutCommentsList() {
  return this.practiceService.findPostsWithoutCommentsList();
}
```

**Código del Servicio:**

```typescript
findPostsWithoutCommentsList() {
  return this.prisma.post.findMany({
    where: {
      comments: {
        none: {},
      },
    },
  });
}
```

---

---

### 📂 **11.8 | Usuarios con posts en categoría específica**

---

- **Método del controlador:** `findUsersByCategory()`
- **Endpoint:** `GET /practice/filter/users-by-category/:categoryId`
- **Descripción:** Filtrar usuarios por relación many-to-many anidada
- **Concepto:** Navegación profunda de relaciones

```bash
curl http://localhost:3000/practice/filter/users-by-category/1
```

**Código del Controlador:**

```typescript
@Get('filter/users-by-category/:categoryId')
findUsersByCategory(@Param('categoryId', ParseIntPipe) categoryId: number) {
  return this.practiceService.findUsersByCategory(categoryId);
}
```

**Código del Servicio:**

```typescript
findUsersByCategory(categoryId: number) {
  return this.prisma.user.findMany({
    where: {
      posts: {
        some: {
          postCategories: {
            some: {
              categoryId: categoryId,
            },
          },
        },
      },
    },
  });
}
```

**Query Prisma:**

```typescript
where: {
  posts: {
    some: {
      postCategories: {
        some: {
          categoryId: categoryId;
        }
      }
    }
  }
}
```

**Explicación:** Usuario → tiene posts → que tienen categorías → con ID específico

---

---

### 📂 **11.9 | Posts de autores activos**

---

- **Método del controlador:** `findPostsFromActiveAuthors()`
- **Endpoint:** `GET /practice/filter/posts-from-active-authors`
- **Descripción:** Filtrar por condición en relación inversa (hacia arriba)
- **Concepto:** Filtrado bidireccional

```bash
curl http://localhost:3000/practice/filter/posts-from-active-authors
```

**Código del Controlador:**

```typescript
@Get('filter/posts-from-active-authors')
findPostsFromActiveAuthors() {
  return this.practiceService.findPostsFromActiveAuthors();
}
```

**Código del Servicio:**

```typescript
findPostsFromActiveAuthors() {
  return this.prisma.post.findMany({
    where: {
      author: {
        isActive: true,
      },
    },
    include: {
      author: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });
}
```

**Query Prisma:**

```typescript
where: {
  author: {
    isActive: true; // Condición en el modelo relacionado
  }
}
```

---

---

### 📂 **11.10 | Usuarios con perfil Y posts publicados**

---

- **Método del controlador:** `findUsersWithProfileAndPublishedPosts()`
- **Endpoint:** `GET /practice/filter/users-profile-and-posts`
- **Descripción:** Múltiples condiciones en diferentes relaciones
- **Concepto:** Combinar filtros de múltiples relaciones

```bash
curl http://localhost:3000/practice/filter/users-profile-and-posts
```

**Código del Controlador:**

```typescript
@Get('filter/users-profile-and-posts')
findUsersWithProfileAndPublishedPosts() {
  return this.practiceService.findUsersWithProfileAndPublishedPosts();
}
```

**Código del Servicio:**

```typescript
findUsersWithProfileAndPublishedPosts() {
  return this.prisma.user.findMany({
    where: {
      AND: [
        {
          profile: {
            isNot: null, // Tiene perfil
          },
        },
        {
          posts: {
            some: {
              published: true,
            },
          },
        },
      ],
    },
  });
}
```

**Query Prisma:**

```typescript
where: {
  AND: [
    {
      profile: {
        isNot: null, // Tiene perfil
      },
    },
    {
      posts: {
        some: {
          published: true,
        },
      },
    },
  ];
}
```

---

---

### 📂 **11.11 | Posts con comentarios de autor específico**

---

- **Método del controlador:** `findPostsWithCommentsFromAuthor()`
- **Endpoint:** `GET /practice/filter/posts-with-comments-from/:authorName`
- **Descripción:** Filtrar por campo de texto en relación
- **Concepto:** Búsqueda de texto en relaciones

```bash
curl http://localhost:3000/practice/filter/posts-with-comments-from/Juan
```

**Código del Controlador:**

```typescript
@Get('filter/posts-with-comments-from/:authorName')
findPostsWithCommentsFromAuthor(@Param('authorName') authorName: string) {
  return this.practiceService.findPostsWithCommentsFromAuthor(authorName);
}
```

**Código del Servicio:**

```typescript
findPostsWithCommentsFromAuthor(authorName: string) {
  return this.prisma.post.findMany({
    where: {
      comments: {
        some: {
          authorName: {
            contains: authorName,
          },
        },
      },
    },
    include: {
      comments: {
        where: {
          authorName: {
            contains: authorName,
          },
        },
      },
    },
  });
}
```

---

---

### 📂 **11.12 | Usuarios activos con posts recientes**

---

- **Método del controlador:** `findActiveUsersWithRecentPosts()`
- **Endpoint:** `GET /practice/filter/active-users-recent-posts/:days`
- **Descripción:** Combinar condiciones del modelo principal con relaciones
- **Concepto:** Filtros complejos con fechas

```bash
curl http://localhost:3000/practice/filter/active-users-recent-posts/7
```

**Código del Controlador:**

```typescript
@Get('filter/active-users-recent-posts/:days')
findActiveUsersWithRecentPosts(@Param('days', ParseIntPipe) days: number) {
  return this.practiceService.findActiveUsersWithRecentPosts(days);
}
```

**Código del Servicio:**

```typescript
findActiveUsersWithRecentPosts(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);

  return this.prisma.user.findMany({
    where: {
      AND: [
        { isActive: true },
        {
          posts: {
            some: {
              createdAt: { gte: date },
            },
          },
        },
      ],
    },
  });
}
```

---

### 📂 **11.13 | Posts con múltiples categorías**

---

- **Método del controlador:** `findPostsWithMultipleCategories()`
- **Endpoint:** `GET /practice/filter/posts-multiple-categories/:min`
- **Descripción:** Posts que tienen al menos N categorías asociadas
- **Concepto:** Filtrar many-to-many por cantidad de relaciones

```bash
curl http://localhost:3000/practice/filter/posts-multiple-categories/2
```

**Código del Controlador:**

```typescript
@Get('filter/posts-multiple-categories/:min')
findPostsWithMultipleCategories(@Param('min', ParseIntPipe) min: number) {
  return this.practiceService.findPostsWithMultipleCategories(min);
}
```

**Código del Servicio:**

```typescript
findPostsWithMultipleCategories(minCategories: number) {
  return this.prisma.post.findMany({
    where: {
      postCategories: {
        _count: {
          gte: minCategories,
        },
      },
    },
    include: {
      _count: {
        select: {
          postCategories: true,
        },
      },
      postCategories: {
        include: {
          category: true,
        },
      },
    },
  });
}
```

**Explicación:**

- **`_count: { gte: minCategories }`**: Filtra posts que tengan **al menos N categorías**
- **Diferencia con `some: {}`**: 
  - `some: {}` retorna posts con **al menos 1 categoría** (ignora el parámetro)
  - `_count: { gte: minCategories }` retorna posts con **exactamente N o más categorías** (usa el parámetro)
- **Ejemplo**: Si `minCategories = 2`, solo retorna posts con 2 o más categorías

**Espejo SQL:**

```sql
SELECT p.* FROM "Post" p
WHERE (
  SELECT COUNT(*) FROM "PostCategory" pc 
  WHERE pc."postId" = p."id"
) >= 2;
```

**Resultado Esperado:**

```json
[
  {
    "id": 1,
    "title": "Post con 3 categorías",
    "_count": {
      "postCategories": 3
    },
    "postCategories": [
      { "category": { "id": 1, "name": "Tecnología" } },
      { "category": { "id": 2, "name": "Programación" } },
      { "category": { "id": 5, "name": "TypeScript" } }
    ]
  }
]
```
```

---

---

### 📂 **11.14 | Usuarios sin perfil pero con posts**

---

- **Método del controlador:** `findUsersWithoutProfileButWithPosts()`
- **Endpoint:** `GET /practice/filter/users-no-profile-with-posts`
- **Descripción:** Combinar `is null` (one-to-one) con `some` (one-to-many)
- **Concepto:** Condiciones mixtas de relaciones

```bash
curl http://localhost:3000/practice/filter/users-no-profile-with-posts
```

**Código del Controlador:**

```typescript
@Get('filter/users-no-profile-with-posts')
findUsersWithoutProfileButWithPosts() {
  return this.practiceService.findUsersWithoutProfileButWithPosts();
}
```

**Código del Servicio:**

```typescript
findUsersWithoutProfileButWithPosts() {
  return this.prisma.user.findMany({
    where: {
      AND: [
        {
          profile: {
            is: null,
          },
        },
        {
          posts: {
            some: {},
          },
        },
      ],
    },
  });
}
```

**Query Prisma:**

```typescript
where: {
  AND: [
    {
      profile: {
        is: null, // Sin perfil
      },
    },
    {
      posts: {
        some: {}, // Con posts
      },
    },
  ];
}
```

---

---

### 📂 **11.15 | Posts populares de usuarios activos en categoría**

---

- **Método del controlador:** `findPopularPostsFromActiveUsersInCategory()`
- **Endpoint:** `GET /practice/filter/popular-posts?categoryId=1&minViews=100`
- **Descripción:** Query complejo con múltiples relaciones y condiciones
- **Concepto:** Consulta avanzada para reportes

```bash
curl "http://localhost:3000/practice/filter/popular-posts?categoryId=1&minViews=100"
```

**Código del Controlador:**

```typescript
@Get('filter/popular-posts')
findPopularPostsFromActiveUsersInCategory(
  @Query('categoryId', ParseIntPipe) categoryId: number,
  @Query('minViews', ParseIntPipe) minViews: number,
) {
  return this.practiceService.findPopularPostsFromActiveUsersInCategory(
    categoryId,
    minViews,
  );
}
```

**Código del Servicio:**

```typescript
findPopularPostsFromActiveUsersInCategory(
  categoryId: number,
  minViews: number,
) {
  return this.prisma.post.findMany({
    where: {
      AND: [
        { viewCount: { gte: minViews } },
        { published: true },
        {
          author: {
            isActive: true,
          },
        },
        {
          postCategories: {
            some: {
              categoryId: categoryId,
            },
          },
        },
      ],
    },
    include: {
      author: {
        select: {
          name: true,
          email: true,
        },
      },
      postCategories: {
        include: {
          category: true,
        },
      },
      _count: {
        select: {
          comments: true,
        },
      },
    },
    orderBy: {
      viewCount: 'desc',
    },
  });
}
```

**Condiciones combinadas:**

- Post con mínimo de views
- Post publicado
- Autor activo
- Post en categoría específica

---

---

### 📂 **11.16 | Categorías con posts publicados**

---

- **Método del controlador:** `findCategoriesWithPublishedPosts()`
- **Endpoint:** `GET /practice/filter/categories-with-published-posts`
- **Descripción:** Filtrar desde el lado opuesto de many-to-many
- **Concepto:** Navegación inversa de many-to-many

```bash
curl http://localhost:3000/practice/filter/categories-with-published-posts
```

**Código del Controlador:**

```typescript
@Get('filter/categories-with-published-posts')
findCategoriesWithPublishedPosts() {
  return this.practiceService.findCategoriesWithPublishedPosts();
}
```

**Código del Servicio:**

```typescript
findCategoriesWithPublishedPosts() {
  return this.prisma.category.findMany({
    where: {
      posts: {
        some: {
          post: {
            published: true,
          },
        },
      },
    },
    include: {
      _count: {
        select: {
          posts: true,
        },
      },
    },
  });
}
```

---

---

### 📂 **11.17 | Usuarios con posts sin comentarios**

---

- **Método del controlador:** `findUsersWithPostsWithoutComments()`
- **Endpoint:** `GET /practice/filter/users-posts-no-comments`
- **Descripción:** Negación en relación anidada (posts sin comentarios)
- **Concepto:** `none` en relaciones anidadas

```bash
curl http://localhost:3000/practice/filter/users-posts-no-comments
```

**Código del Controlador:**

```typescript
@Get('filter/users-posts-no-comments')
findUsersWithPostsWithoutComments() {
  return this.practiceService.findUsersWithPostsWithoutComments();
}
```

**Código del Servicio:**

```typescript
findUsersWithPostsWithoutComments() {
  return this.prisma.user.findMany({
    where: {
      posts: {
        some: {
          comments: {
            none: {},
          },
        },
      },
    },
  });
}
```

---

---

### 📂 **11.18 | Usuarios engaged (con actividad)**

---

- **Método del controlador:** `findEngagedUsers()`
- **Endpoint:** `GET /practice/filter/engaged-users`
- **Descripción:** Filtros dinámicos complejos para análisis de usuarios
- **Concepto:** Query parametrizable para dashboards
- **Parámetros opcionales:**
  - `minPosts`: Mínimo de posts
  - `minViews`: Mínimo de views por post
  - `days`: Posts en últimos N días

```bash
curl "http://localhost:3000/practice/filter/engaged-users?minPosts=2&minViews=150&days=30"
```

**Código del Controlador:**

```typescript
@Get('filter/engaged-users')
findEngagedUsers(
  @Query('minPosts') minPosts?: string,
  @Query('minViews') minViews?: string,
  @Query('days') days?: string,
) {
  const params: any = {};
  if (minPosts) params.minPosts = parseInt(minPosts, 10);
  if (minViews) params.minViews = parseInt(minViews, 10);
  if (days) params.days = parseInt(days, 10);

  return this.practiceService.findEngagedUsers(params);
}
```

**Código del Servicio:**

```typescript
async findEngagedUsers(params: {
  minPosts?: number;
  minViews?: number;
  days?: number;
}) {
  const date = new Date();
  if (params.days) {
    date.setDate(date.getDate() - params.days);
  }

  const users = await this.prisma.user.findMany({
    where: {
      AND: [
        { isActive: true },
        {
          posts: {
            some: {
              AND: [
                { published: true },
                ...(params.minViews
                  ? [{ viewCount: { gte: params.minViews } }]
                  : []),
                ...(params.days ? [{ createdAt: { gte: date } }] : []),
              ],
            },
          },
        },
      ],
    },
    include: {
      _count: {
        select: {
          posts: true,
        },
      },
      posts: {
        where: {
          published: true,
          ...(params.minViews && { viewCount: { gte: params.minViews } }),
          ...(params.days && { createdAt: { gte: date } }),
        },
        select: {
          id: true,
          title: true,
          viewCount: true,
          createdAt: true,
        },
        orderBy: {
          viewCount: 'desc',
        },
        take: 5,
      },
    },
  });

  const minPosts = params.minPosts;
  if (minPosts) {
    return users.filter((user) => user._count.posts >= minPosts);
  }

  return users;
}
```

---

## NIVEL 12 - CONSULTAS AVANZADAS Y DASHBOARDS

**Sinopsis:** Orquestación de múltiples técnicas para resolver requerimientos de negocio complejos.

**Objetivos de aprendizaje:**

- Combinar agregaciones, proyecciones y filtros en consultas transversales.
- Implementar algoritmos de búsqueda y recomendación.
- Optimizar el rendimiento mediante la paralelización de promesas.

**Métodos a enfocar:**

- `Promise.all()`
- `aggregate()`
- `select`
- `include`

---

---

### 📂 **12.1 | Búsqueda full-text en múltiples tablas**

---

- **Método del controlador:** `fullTextSearch()`
- **Endpoint:** `GET /practice/advanced/search/:term`
- **Descripción:** Busca un término en usuarios, posts y comentarios simultáneamente.
- **Concepto:** Orquestación con `Promise.all()`.

```bash
curl http://localhost:3000/practice/advanced/search/tecnologia
```

**Código del Controlador:**

```typescript
@Get('advanced/search/:term')
fullTextSearch(@Param('term') searchTerm: string) {
  return this.practiceService.fullTextSearch(searchTerm);
}
```

**Código del Servicio:**

```typescript
async fullTextSearch(searchTerm: string) {
  const [users, posts, comments] = await Promise.all([
    this.prisma.user.findMany({
      where: {
        OR: [
          { name: { contains: searchTerm } },
          { email: { contains: searchTerm } },
        ],
      },
      take: 10,
    }),
    this.prisma.post.findMany({
      where: {
        OR: [
          { title: { contains: searchTerm } },
          { content: { contains: searchTerm } },
        ],
      },
      include: {
        author: {
          select: {
            name: true,
          },
        },
      },
      take: 10,
    }),
    this.prisma.comment.findMany({
      where: {
        content: { contains: searchTerm },
      },
      include: {
        post: {
          select: {
            title: true,
          },
        },
      },
      take: 10,
    }),
  ]);

  return {
    users,
    posts,
    comments,
    total: users.length + posts.length + comments.length,
  };
}
```

---

---

### 📂 **12.2 | Usuarios con estadísticas de posts**

---

- **Método del controlador:** `getUsersWithPostStats()`
- **Endpoint:** `GET /practice/advanced/users-with-stats`
- **Descripción:** Listado de usuarios enriquecido con cálculos agregados de sus posts.
- **Concepto:** `aggregate` dentro de un mapeo de resultados.

```bash
curl http://localhost:3000/practice/advanced/users-with-stats
```

**Código del Controlador:**

```typescript
@Get('advanced/users-with-stats')
getUsersWithPostStats() {
  return this.practiceService.getUsersWithPostStats();
}
```

**Código del Servicio:**

```typescript
async getUsersWithPostStats() {
  const users = await this.prisma.user.findMany({
    include: {
      _count: {
        select: {
          posts: true,
        },
      },
    },
  });

  const usersWithStats = await Promise.all(
    users.map(async (user) => {
      const postStats = await this.prisma.post.aggregate({
        where: { authorId: user.id },
        _sum: { viewCount: true },
        _avg: { viewCount: true },
        _max: { viewCount: true },
      });

      return {
        ...user,
        postStats: {
          totalPosts: user._count.posts,
          totalViews: postStats._sum.viewCount || 0,
          avgViews: postStats._avg.viewCount || 0,
          maxViews: postStats._max.viewCount || 0,
        },
      };
    }),
  );

  return usersWithStats;
}
```

---

---

### 📂 **12.3 | Top autores por views**

---

- **Método del controlador:** `getTopAuthorsByViews()`
- **Endpoint:** `GET /practice/advanced/top-authors?limit=5`
- **Descripción:** Ranking de autores basado en la suma total de visualizaciones de sus posts publicados.
- **Concepto:** Agregación + Ordenamiento manual.

```bash
curl http://localhost:3000/practice/advanced/top-authors?limit=5
```

**Código del Controlador:**

```typescript
@Get('advanced/top-authors')
getTopAuthorsByViews(@Query('limit', ParseIntPipe) limit: number = 10) {
  return this.practiceService.getTopAuthorsByViews(limit);
}
```

**Código del Servicio:**

```typescript
async getTopAuthorsByViews(limit: number = 10) {
  const users = await this.prisma.user.findMany({
    where: {
      posts: {
        some: {},
      },
    },
  });

  const usersWithViews = await Promise.all(
    users.map(async (user) => {
      const stats = await this.prisma.post.aggregate({
        where: { authorId: user.id, published: true },
        _sum: { viewCount: true },
        _count: true,
      });

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        totalPosts: stats._count,
        totalViews: stats._sum.viewCount || 0,
      };
    }),
  );

  return usersWithViews
    .sort((a, b) => b.totalViews - a.totalViews)
    .slice(0, limit);
}
```

---

---

### 📂 **12.4 | Posts relacionados (por categorías similares)**

---

- **Método del controlador:** `findRelatedPosts()`
- **Endpoint:** `GET /practice/advanced/related-posts/:postId?limit=5`
- **Descripción:** Encuentra posts que tienen al menos una categoría en común con el post especificado.
- **Concepto:** Filtrado por inclusión en array dinámico (`in`).

```bash
curl http://localhost:3000/practice/advanced/related-posts/1?limit=5
```

**Código del Controlador:**

```typescript
@Get('advanced/related-posts/:postId')
findRelatedPosts(
  @Param('postId', ParseIntPipe) postId: number,
  @Query('limit', ParseIntPipe) limit: number = 5,
) {
  return this.practiceService.findRelatedPosts(postId, limit);
}
```

**Código del Servicio:**

```typescript
async findRelatedPosts(postId: number, limit: number = 5) {
  const currentPost = await this.prisma.post.findUnique({
    where: { id: postId },
    include: {
      postCategories: {
        select: { categoryId: true },
      },
    },
  });

  if (!currentPost) return [];

  const categoryIds = currentPost.postCategories.map((pc) => pc.categoryId);

  return this.prisma.post.findMany({
    where: {
      AND: [
        { id: { not: postId } },
        { published: true },
        {
          postCategories: {
            some: {
              categoryId: { in: categoryIds },
            },
          },
        },
      ],
    },
    include: {
      author: {
        select: { name: true },
      },
      postCategories: {
        include: { category: true },
      },
    },
    take: limit,
    orderBy: {
      viewCount: 'desc',
    },
  });
}
```

---

---

### 📂 **12.5 | Feed de actividad reciente**

---

- **Método del controlador:** `getActivityFeed()`
- **Endpoint:** `GET /practice/advanced/activity-feed?days=7&limit=20`
- **Descripción:** Genera una línea de tiempo cronológica combinando posts y comentarios recientes.
- **Concepto:** Combinación programática de flujos de datos.

```bash
curl "http://localhost:3000/practice/advanced/activity-feed?days=7&limit=20"
```

**Código del Controlador:**

```typescript
@Get('advanced/activity-feed')
getActivityFeed(
  @Query('days', ParseIntPipe) days: number = 7,
  @Query('limit', ParseIntPipe) limit: number = 20,
) {
  return this.practiceService.getActivityFeed(days, limit);
}
```

**Código del Servicio:**

```typescript
async getActivityFeed(days: number = 7, limit: number = 20) {
  const date = new Date();
  date.setDate(date.getDate() - days);

  const [recentPosts, recentComments] = await Promise.all([
    this.prisma.post.findMany({
      where: {
        createdAt: { gte: date },
        published: true,
      },
      include: {
        author: { select: { name: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    }),
    this.prisma.comment.findMany({
      where: { createdAt: { gte: date } },
      include: {
        post: { select: { title: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    }),
  ]);

  const activities = [
    ...recentPosts.map((post) => ({
      type: 'POST',
      id: post.id,
      title: post.title,
      userName: post.author.name,
      date: post.createdAt,
    })),
    ...recentComments.map((comment) => ({
      type: 'COMMENT',
      id: comment.id,
      title: `En: ${comment.post.title}`,
      userName: comment.authorName,
      date: comment.createdAt,
    })),
  ];

  return activities
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, limit);
}
```

---

---

### 📂 **12.6 | Dashboard de categorías**

---

- **Método del controlador:** `getCategoryDashboard()`
- **Endpoint:** `GET /practice/advanced/category-dashboard`
- **Descripción:** Proporciona un resumen de desempeño para cada categoría.
- **Concepto:** Transformación compleja de datos relacionales.

```bash
curl http://localhost:3000/practice/advanced/category-dashboard
```

**Código del Controlador:**

```typescript
@Get('advanced/category-dashboard')
getCategoryDashboard() {
  return this.practiceService.getCategoryDashboard();
}
```

**Código del Servicio:**

```typescript
async getCategoryDashboard() {
  const categories = await this.prisma.category.findMany({
    include: {
      _count: {
        select: { posts: true },
      },
      posts: {
        include: {
          post: {
            select: { viewCount: true },
          },
        },
      },
    },
  });

  return categories.map((cat) => {
    const totalViews = cat.posts.reduce(
      (sum, p) => sum + p.post.viewCount,
      0,
    );
    const avgViews = cat._count.posts > 0 ? totalViews / cat._count.posts : 0;

    return {
      id: cat.id,
      name: cat.name,
      postCount: cat._count.posts,
      totalViews,
      avgViews,
    };
  });
}
```

---

---

### 📂 **12.7 | Análisis de engagement avanzado**

---

- **Método del controlador:** `getEngagementAnalysis()`
- **Endpoint:** `GET /practice/advanced/engagement-analysis`
- **Descripción:** Analiza la relación entre visualizaciones y comentarios para determinar el compromiso real.
- **Concepto:** Reporte analítico con múltiples agregaciones.

```bash
curl http://localhost:3000/practice/advanced/engagement-analysis
```

**Código del Controlador:**

```typescript
@Get('advanced/engagement-analysis')
getEngagementAnalysis() {
  return this.practiceService.getEngagementAnalysis();
}
```

**Código del Servicio:**

```typescript
async getEngagementAnalysis() {
  const posts = await this.prisma.post.findMany({
    where: { published: true },
    select: {
      id: true,
      title: true,
      viewCount: true,
      _count: {
        select: { comments: true },
      },
    },
  });

  return posts.map((post) => ({
    postId: post.id,
    title: post.title,
    views: post.viewCount,
    comments: post._count.comments,
    engagementRate:
      post.viewCount > 0
        ? (post._count.comments / post.viewCount) * 100
        : 0,
  }));
}
```

---

---

### 📂 **12.8 | Usuarios similares (Intereses comunes)**

---

- **Método del controlador:** `findSimilarUsers()`
- **Endpoint:** `GET /practice/advanced/similar-users/:userId?limit=5`
- **Descripción:** Recomienda usuarios que han publicado en las mismas categorías que el usuario actual.
- **Concepto:** Búsqueda por intersección de conjuntos de relaciones.

```bash
curl http://localhost:3000/practice/advanced/similar-users/1?limit=5
```

**Código del Controlador:**

```typescript
@Get('advanced/similar-users/:userId')
findSimilarUsers(
  @Param('userId', ParseIntPipe) userId: number,
  @Query('limit', ParseIntPipe) limit: number = 5,
) {
  return this.practiceService.findSimilarUsers(userId, limit);
}
```

**Código del Servicio:**

```typescript
async findSimilarUsers(userId: number, limit: number = 5) {
  const userCategories = await this.prisma.postCategory.findMany({
    where: { post: { authorId: userId } },
    select: { categoryId: true },
    distinct: ['categoryId'],
  });

  const categoryIds = userCategories.map((c) => c.categoryId);

  return this.prisma.user.findMany({
    where: {
      id: { not: userId },
      posts: {
         some: {
          postCategories: {
            some: {
              categoryId: { in: categoryIds },
            },
          },
        },
      },
    },
    include: {
      _count: {
        select: { posts: true },
      },
    },
    take: limit,
  });
}
```

**Métodos a enfocar:**

- `Promise.all()`
- `aggregate()` combined with `findUnique`
- Búsquedas con lógica manual

---

### 📂 **12.1 | Búsqueda multi-tabla (Full-text)**

---

- **Método del controlador:** `fullTextSearch()`
- **Endpoint:** `GET /practice/advanced/search/:term`
- **Descripción:** Busca un término en usuarios, posts y comentarios simultáneamente
- **Concepto:** Búsqueda multi-tabla con queries paralelos

```bash
curl http://localhost:3000/practice/advanced/search/typescript
```

**Resultado esperado:**

```json
{
  "users": [...],
  "posts": [...],
  "comments": [...],
  "total": 15
}
```

**Espejo SQL:**

```sql
-- Usuario
SELECT * FROM "User" WHERE "name" LIKE '%typescript%' OR "email" LIKE '%typescript%';
-- Post
SELECT * FROM "Post" WHERE "title" LIKE '%typescript%' OR "content" LIKE '%typescript%';
-- Comment
SELECT * FROM "Comment" WHERE "content" LIKE '%typescript%';
```

**Técnica utilizada:**

```typescript
// Queries paralelos con Promise.all
const [users, posts, comments] = await Promise.all([
  prisma.user.findMany({ where: { OR: [...] } }),
  prisma.post.findMany({ where: { OR: [...] } }),
  prisma.comment.findMany({ where: { ... } })
]);
```

---

---

### 📂 **12.2 | Usuarios con estadísticas de posts**

---

---

### 💡 Desafíos Extra - Nivel 12

1. **Optimización con Promise.all**: ¿Por qué usamos `Promise.all` en el endpoint `12.1`? Intenta comparar el tiempo de respuesta si ejecutas una query tras otra.
2. **Dashboard de categorías**: Crea un endpoint que devuelva el nombre de todas las categorías y cuántos posts y usuarios interesados tiene cada una.
3. **Feed Personalizado**: El feed de actividad (`12.5`) es global. ¿Cómo lo filtrarías para que solo muestre actividad de usuarios a los que una persona "sigue" (si existiera esa tabla)?

---

## 📘 CHEAT SHEET: PRISMA VS SQL

Aquí tienes una referencia rápida para mapear tus conocimientos de SQL a la sintaxis de Prisma:

| Operación SQL            | Operador Prisma      | Ejemplo Prisma                   |
| :----------------------- | :------------------- | :------------------------------- |
| `WHERE col = val`        | `equals` (o directo) | `{ age: 25 }`                    |
| `WHERE col <> val`       | `not`                | `{ age: { not: 25 } }`           |
| `WHERE col > val`        | `gt`                 | `{ age: { gt: 18 } }`            |
| `WHERE col IN (...)`     | `in`                 | `{ age: { in: [20, 30] } }`      |
| `WHERE col IS NULL`      | `null`               | `{ age: null }`                  |
| `WHERE col LIKE '%...%'` | `contains`           | `{ name: { contains: 'Juan' } }` |
| `WHERE col LIKE 'A%'`    | `startsWith`         | `{ name: { startsWith: 'A' } }`  |
| `AND / OR / NOT`         | `AND` / `OR` / `NOT` | `{ OR: [...] }`                  |
| `EXISTS`                 | `some`               | `{ posts: { some: {} } }`        |
| `NOT EXISTS`             | `none`               | `{ posts: { none: {} } }`        |
| `LEFT JOIN`              | `include` / `select` | `{ include: { posts: true } }`   |
| `GROUP BY` / `HAVING`    | `groupBy` / `having` | `prisma.user.groupBy({ ... })`   |

---

### Notas de Estudio

- **Prisma Studio**: Usa `npx prisma studio` para ver estos datos de forma visual mientras practicas con `curl`.
- **Atomicidad**: Prisma garantiza que los `create/update` anidados ocurran dentro de una transacción de base de datos.
- **Enfoque Pedagógico**: Este proyecto está diseñado para que compares directamente el código con el resultado. ¡No dejes de experimentar con los Desafíos Extra!

- **Método del controlador:** `getUsersWithPostStats()`
- **Endpoint:** `GET /practice/advanced/users-with-stats`
- **Descripción:** Cada usuario con sus estadísticas de posts agregadas
- **Concepto:** Combinar `findMany` con `aggregate` por usuario

```bash
curl http://localhost:3000/practice/advanced/users-with-stats
```

**Resultado esperado:**

```json
[
  {
    "id": 1,
    "name": "Juan Pérez",
    "postStats": {
      "totalPosts": 3,
      "totalViews": 450,
      "avgViews": 150,
      "maxViews": 300
    }
  }
]
```

---

---

### 📂 **12.3 | Top autores por views**

---

- **Método del controlador:** `getTopAuthorsByViews()`
- **Endpoint:** `GET /practice/advanced/top-authors?limit=10`
- **Descripción:** Ranking de autores más populares por visualizaciones totales
- **Concepto:** Agregación + ordenamiento en memoria

```bash
curl "http://localhost:3000/practice/advanced/top-authors?limit=5"
```

**Técnica:**

1. Obtener todos los usuarios con posts
2. Calcular total de views por usuario
3. Ordenar en JavaScript
4. Limitar resultados

---

---

### 📂 **12.4 | Posts relacionados**

---

- **Método del controlador:** `findRelatedPosts()`
- **Endpoint:** `GET /practice/advanced/related-posts/:postId?limit=5`
- **Descripción:** Encuentra posts similares basándose en categorías en común
- **Concepto:** Algoritmo de recomendación simple

```bash
curl "http://localhost:3000/practice/advanced/related-posts/1?limit=5"
```

**Algoritmo:**

1. Obtener categorías del post actual
2. Buscar posts con categorías similares
3. Excluir el post actual
4. Ordenar por popularidad

---

---

### 📂 **12.5 | Feed de actividad**

---

- **Método del controlador:** `getActivityFeed()`
- **Endpoint:** `GET /practice/advanced/activity-feed?days=7&limit=20`
- **Descripción:** Timeline combinado de posts y comentarios recientes
- **Concepto:** Unión de múltiples tipos de actividad

```bash
curl "http://localhost:3000/practice/advanced/activity-feed?days=7&limit=20"
```

**Resultado esperado:**

```json
[
  {
    "type": "post",
    "date": "2024-12-17T10:00:00Z",
    "data": { ... }
  },
  {
    "type": "comment",
    "date": "2024-12-17T09:30:00Z",
    "data": { ... }
  }
]
```

---

---

### 📂 **12.6 | Dashboard de categorías**

---

- **Método del controlador:** `getCategoryDashboard()`
- **Endpoint:** `GET /practice/advanced/category-dashboard`
- **Descripción:** Estadísticas completas por cada categoría
- **Concepto:** Métricas agregadas por categoría

```bash
curl http://localhost:3000/practice/advanced/category-dashboard
```

**Estadísticas incluidas:**

- Total de posts
- Posts publicados
- Usuarios interesados
- Total de views

---

---

### 📂 **12.7 | Análisis de engagement**

---

- **Método del controlador:** `getEngagementAnalysis()`
- **Endpoint:** `GET /practice/advanced/engagement-analysis`
- **Descripción:** Métricas de interacción: tasa de comentarios por view
- **Concepto:** Cálculo de KPIs (Key Performance Indicators)

```bash
curl http://localhost:3000/practice/advanced/engagement-analysis
```

**Métricas calculadas:**

```json
{
  "id": 1,
  "title": "Post Title",
  "views": 300,
  "comments": 15,
  "engagementRate": "5.00", // (comments/views) * 100
  "daysOld": 5
}
```

---

---

### 📂 **12.8 | Usuarios similares**

---

- **Método del controlador:** `findSimilarUsers()`
- **Endpoint:** `GET /practice/advanced/similar-users/:userId?limit=5`
- **Descripción:** Encuentra usuarios con intereses similares (categorías comunes)
- **Concepto:** Sistema de recomendación por similitud

```bash
curl "http://localhost:3000/practice/advanced/similar-users/1?limit=5"
```

**Algoritmo:**

1. Obtener categorías del usuario
2. Buscar usuarios con categorías en común
3. Calcular score de similitud (cantidad de categorías comunes)
4. Ordenar por score

---

---

### 📂 **12.9 | Reporte completo de usuario**

---

- **Método del controlador:** `getUserReport()`
- **Endpoint:** `GET /practice/advanced/user-report/:userId`
- **Descripción:** Reporte detallado con toda la información relevante
- **Concepto:** Consulta maestra para perfil de usuario

```bash
curl http://localhost:3000/practice/advanced/user-report/1
```

**Información incluida:**

- Datos básicos y perfil
- Estadísticas de posts (total, publicados, views, promedio)
- Top 5 posts más populares
- Categorías de interés
- Total de comentarios recibidos

---

---

### 📂 **12.10 | Posts trending**

---

- **Método del controlador:** `getTrendingPosts()`
- **Endpoint:** `GET /practice/advanced/trending-posts?days=7&limit=10`
- **Descripción:** Posts con más actividad reciente (views + comentarios ponderados)
- **Concepto:** Algoritmo de trending

```bash
curl "http://localhost:3000/practice/advanced/trending-posts?days=7&limit=10"
```

**Fórmula del score:**

```
trendingScore = viewCount + (commentCount * 5)
```

**Explicación:** Los comentarios pesan más porque indican mayor engagement.

---

## CONCEPTOS CLAVE - NIVELES 11 Y 12

### Operadores de Filtrado en Relaciones

| Operador | Tipo de Relación          | Uso                   |
| -------- | ------------------------- | --------------------- |
| `some`   | One-to-many, Many-to-many | Al menos uno cumple   |
| `none`   | One-to-many, Many-to-many | Ninguno cumple        |
| `every`  | One-to-many, Many-to-many | Todos cumplen         |
| `is`     | One-to-one                | La relación cumple    |
| `isNot`  | One-to-one                | La relación no cumple |

### Diferencia: Filtrar vs Incluir

**Filtrar (WHERE en modelo principal):**

```typescript
// ¿QUÉ usuarios traer?
where: {
  posts: {
    some: {
      published: true;
    }
  }
}
// Trae solo usuarios que tengan al menos un post publicado
```

**Incluir (INCLUDE de relaciones):**

```typescript
// ¿QUÉ datos relacionados traer de cada usuario?
include: {
  posts: {
    where: {
      published: true;
    }
  }
}
// Trae todos los usuarios, pero solo sus posts publicados
```

### Patrones Comunes

#### Patrón 1: Verificar Existencia

```typescript
// Tiene al menos uno
where: {
  posts: {
    some: {
    }
  }
}

// No tiene ninguno
where: {
  posts: {
    none: {
    }
  }
}
```

#### Patrón 2: Condición en Relación

```typescript
// Al menos uno cumple condición
where: {
  posts: {
    some: {
      published: true,
      viewCount: { gt: 100 }
    }
  }
}
```

#### Patrón 3: Todos Cumplen

```typescript
// Todos los posts publicados
where: {
  posts: {
    every: {
      published: true;
    }
  }
}
```

#### Patrón 4: Navegación Profunda

```typescript
// Usuario → Post → Categoría
where: {
  posts: {
    some: {
      postCategories: {
        some: {
          categoryId: 1;
        }
      }
    }
  }
}
```

### Optimización de Consultas Complejas

**Problema: Múltiples consultas en bucle**

```typescript
// ❌ MAL - N consultas
for (const user of users) {
  const stats = await prisma.post.aggregate({
    where: { authorId: user.id },
  });
}
```

**Solución: Consultas paralelas**

```typescript
// ✅ BIEN - Paralelización
const usersWithStats = await Promise.all(
  users.map(async (user) => {
    const stats = await prisma.post.aggregate({
      where: { authorId: user.id },
    });
    return { ...user, stats };
  }),
);
```

**Mejor aún: Raw SQL o Views materializadas para casos muy complejos**

### Agregaciones con Relaciones

**Técnica combinada:**

```typescript
// 1. Obtener registros con _count
const users = await prisma.user.findMany({
  include: {
    _count: { select: { posts: true } },
  },
});

// 2. Calcular agregaciones adicionales
const stats = await prisma.post.aggregate({
  where: { authorId: userId },
  _sum: { viewCount: true },
  _avg: { viewCount: true },
});
```

### Casos de Uso Reales

| Caso de Uso                | Técnica Prisma                   |
| -------------------------- | -------------------------------- |
| "Usuarios activos"         | `some` con fecha reciente        |
| "Contenido sin engagement" | `none` en comentarios            |
| "Top contributors"         | `aggregate` + sort en memoria    |
| "Recomendaciones"          | Búsqueda por atributos comunes   |
| "Feed de actividad"        | Union de múltiples queries       |
| "Análisis de tendencias"   | Fórmula de scoring personalizada |

---

## RESUMEN DE TÉCNICAS AVANZADAS

### Queries Paralelos

```typescript
const [data1, data2, data3] = await Promise.all([
  prisma.model1.findMany(),
  prisma.model2.findMany(),
  prisma.model3.findMany(),
]);
```

### Agregaciones por Registro

```typescript
const records = await prisma.model.findMany();
const withStats = await Promise.all(
  records.map(async (record) => {
    const stats = await prisma.related.aggregate({
      where: { foreignKey: record.id },
    });
    return { ...record, stats };
  }),
);
```

### Scoring y Ranking

```typescript
const items = await prisma.model.findMany();
const scored = items.map((item) => ({
  ...item,
  score: calculateScore(item),
}));
scored.sort((a, b) => b.score - a.score);
```

### Combinación de Resultados

```typescript
const combined = [
  ...posts.map((p) => ({ type: 'post', data: p })),
  ...comments.map((c) => ({ type: 'comment', data: c })),
].sort((a, b) => b.data.date - a.data.date);
```

---

## PRÓXIMO NIVEL: RELACIONES RECURSIVAS

En el siguiente nivel abordaremos **relaciones recursivas**, específicamente para modelar una estructura de **plan de cuentas contable**, donde cada cuenta puede tener cuentas hijas de cualquier nivel de profundidad.

**Características:**

- Jerarquías de N niveles
- Autorreferencia en el modelo
- Consultas recursivas
- Navegación de árbol (parent/children)

---

## INTRODUCCIÓN: RELACIONES RECURSIVAS

### ¿Qué es una Relación Recursiva?

Una **relación recursiva** (o autorreferencia) ocurre cuando un modelo tiene una relación consigo mismo. Es decir, un registro puede estar relacionado con otros registros de la misma tabla.

**Ejemplo visual:**

```
Usuario
├─ posts → Post
└─ manager → Usuario (relación recursiva)
```

### Casos de Uso Comunes

| Estructura                     | Ejemplo                   | Uso                             |
| ------------------------------ | ------------------------- | ------------------------------- |
| **Jerarquía Organizacional**   | Empleado → Jefe           | Organigramas                    |
| **Categorías Anidadas**        | Categoría → Subcategorías | E-commerce                      |
| **Comentarios con Respuestas** | Comentario → Respuestas   | Foros, redes sociales           |
| **Estructura de Archivos**     | Carpeta → Subcarpetas     | Sistemas de archivos            |
| **Plan de Cuentas**            | Cuenta → Subcuentas       | **Contabilidad** ← Nuestro caso |

---

## CASO DE ESTUDIO: PLAN DE CUENTAS CONTABLE

### Contexto del Negocio

Un **plan de cuentas** es la estructura fundamental de la contabilidad de una empresa. Organiza todas las cuentas en una jerarquía de árbol:

```
1. ACTIVOS
   ├─ 1.1 ACTIVOS CORRIENTES
   │   ├─ 1.1.1 EFECTIVO Y EQUIVALENTES
   │   │   ├─ 1.1.1.1 CAJA
   │   │   └─ 1.1.1.2 BANCOS
   │   │       ├─ 1.1.1.2.1 Banco Nacional - CC
   │   │       ├─ 1.1.1.2.2 Banco Nacional - Ahorros
   │   │       └─ 1.1.1.2.3 Banco Internacional
   │   ├─ 1.1.2 CUENTAS POR COBRAR
   │   └─ 1.1.3 INVENTARIOS
   └─ 1.2 ACTIVOS NO CORRIENTES
       ├─ 1.2.1 PROPIEDAD, PLANTA Y EQUIPO
       │   ├─ 1.2.1.1 TERRENOS
       │   ├─ 1.2.1.2 EDIFICIOS
       │   └─ 1.2.1.3 VEHÍCULOS
       └─ 1.2.2 ACTIVOS INTANGIBLES
```

### Características del Modelo

**Campos principales:**

- `code`: Código jerárquico (1, 1.1, 1.1.1, 1.1.1.1)
- `name`: Nombre de la cuenta
- `type`: Tipo contable (ASSET, LIABILITY, EQUITY, INCOME, EXPENSE)
- `parentId`: ID de la cuenta padre (null para raíz)
- `level`: Nivel de profundidad (1 = raíz, 2 = hijos, etc.)
- `balance`: Saldo de la cuenta

**Relaciones:**

- `parent`: Una cuenta → Una cuenta padre (opcional)
- `children`: Una cuenta → Múltiples cuentas hijas

### Schema Prisma

```prisma
model Account {
  id          Int      @id @default(autoincrement())
  code        String   @unique
  name        String
  type        AccountType
  parentId    Int?
  level       Int      @default(1)
  balance     Decimal  @default(0)

  // RELACIÓN RECURSIVA
  parent      Account?  @relation("AccountHierarchy", fields: [parentId], references: [id])
  children    Account[] @relation("AccountHierarchy")
}

enum AccountType {
  ASSET       // Activo
  LIABILITY   // Pasivo
  EQUITY      // Patrimonio
  INCOME      // Ingreso
  EXPENSE     // Gasto
}
```

**Elementos clave:**

1. **Nombre de relación**: `"AccountHierarchy"` debe ser igual en ambos lados
2. **`parentId` nullable**: Permite cuentas raíz (sin padre)
3. **Doble dirección**: `parent` (uno) y `children` (muchos)

---

## NIVEL 13 - CONSULTAS RECURSIVAS BÁSICAS

### 13.1 Todas las cuentas (lista plana)

- **Endpoint:** `GET /practice/accounts/all`
- **Descripción:** Obtiene todas las cuentas sin jerarquía
- **Uso:** Vista de lista simple

```bash
curl http://localhost:3000/practice/accounts/all
```

---

### 13.2 Cuentas raíz (nivel 1)

- **Endpoint:** `GET /practice/accounts/root`
- **Descripción:** Solo cuentas principales (sin padre)
- **Condición:** `where: { parentId: null }`

```bash
curl http://localhost:3000/practice/accounts/root
```

**Resultado esperado:**

```json
[
  { "id": 1, "code": "1", "name": "ACTIVOS", "parentId": null },
  { "id": 2, "code": "2", "name": "PASIVOS", "parentId": null },
  { "id": 3, "code": "3", "name": "PATRIMONIO", "parentId": null },
  { "id": 4, "code": "4", "name": "INGRESOS", "parentId": null },
  { "id": 5, "code": "5", "name": "GASTOS", "parentId": null }
]
```

---

### 13.3 Cuenta con hijos directos

- **Endpoint:** `GET /practice/accounts/:id/with-children`
- **Descripción:** Una cuenta con sus subcuentas inmediatas (1 nivel)
- **Técnica:** `include: { children: true }`

```bash
curl http://localhost:3000/practice/accounts/1/with-children
```

**Resultado esperado:**

```json
{
  "id": 1,
  "code": "1",
  "name": "ACTIVOS",
  "children": [
    { "id": 6, "code": "1.1", "name": "ACTIVOS CORRIENTES" },
    { "id": 7, "code": "1.2", "name": "ACTIVOS NO CORRIENTES" }
  ]
}
```

---

### 13.4 Cuenta con su padre

- **Endpoint:** `GET /practice/accounts/:id/with-parent`
- **Descripción:** Una cuenta con su cuenta padre
- **Técnica:** `include: { parent: true }`

```bash
curl http://localhost:3000/practice/accounts/6/with-parent
```

---

### 13.5 Cuenta con padre e hijos

- **Endpoint:** `GET /practice/accounts/:id/context`
- **Descripción:** Contexto completo (arriba y abajo)
- **Uso:** Navegación de UI

```bash
curl http://localhost:3000/practice/accounts/8/context
```

---

### 13.6 Cuentas por nivel

- **Endpoint:** `GET /practice/accounts/level/:level`
- **Descripción:** Filtrar por profundidad
- **Ejemplos:**
  - Nivel 1 = cuentas principales
  - Nivel 2 = primera subcategorización
  - Nivel 5 = cuentas más detalladas

```bash
curl http://localhost:3000/practice/accounts/level/2
```

---

### 13.7 Cuentas por tipo

- **Endpoint:** `GET /practice/accounts/type/:type`
- **Descripción:** Filtrar por tipo contable
- **Tipos:** ASSET, LIABILITY, EQUITY, INCOME, EXPENSE

```bash
curl http://localhost:3000/practice/accounts/type/ASSET
```

---

### 13.8 Árbol de 2 niveles

- **Endpoint:** `GET /practice/accounts/tree/two-levels`
- **Descripción:** Raíz con hijos directos
- **Uso:** Menú desplegable básico

```bash
curl http://localhost:3000/practice/accounts/tree/two-levels
```

**Query Prisma:**

```typescript
findMany({
  where: { parentId: null },
  include: {
    children: true,
  },
});
```

---

### 13.9 Árbol de 3 niveles

- **Endpoint:** `GET /practice/accounts/tree/three-levels`
- **Descripción:** Raíz → Hijos → Nietos
- **Uso:** Vista expandida

```bash
curl http://localhost:3000/practice/accounts/tree/three-levels
```

**Query Prisma:**

```typescript
findMany({
  where: { parentId: null },
  include: {
    children: {
      include: {
        children: true,
      },
    },
  },
});
```

---

### 13.10 Árbol completo (5 niveles)

- **Endpoint:** `GET /practice/accounts/tree/complete`
- **Descripción:** Toda la jerarquía anidada
- **Advertencia:** Puede ser pesado en árboles grandes

```bash
curl http://localhost:3000/practice/accounts/tree/complete
```

**Query Prisma (5 niveles anidados):**

```typescript
findMany({
  where: { parentId: null },
  include: {
    children: {
      include: {
        children: {
          include: {
            children: {
              include: {
                children: true,
              },
            },
          },
        },
      },
    },
  },
});
```

---

### 13.11 Contar hijos directos

- **Endpoint:** `GET /practice/accounts/:id/count-children`
- **Descripción:** Cantidad de subcuentas inmediatas

```bash
curl http://localhost:3000/practice/accounts/1/count-children
```

---

### 13.12 Verificar si tiene hijos

- **Endpoint:** `GET /practice/accounts/:id/has-children`
- **Descripción:** Booleano: ¿tiene subcuentas?
- **Uso:** UI (mostrar/ocultar flecha de expansión)

```bash
curl http://localhost:3000/practice/accounts/1/has-children
```

---

### 13.13 Cuentas hoja (sin hijos)

- **Endpoint:** `GET /practice/accounts/leaf`
- **Descripción:** Cuentas del nivel más profundo
- **Uso:** Cuentas operativas (donde se registran movimientos)
- **Operador:** `children: { none: {} }`

```bash
curl http://localhost:3000/practice/accounts/leaf
```

**Concepto contable:** En contabilidad, solo las cuentas hoja (sin hijos) reciben movimientos directos.

---

### 13.14 Cuentas no-hoja (con hijos)

- **Endpoint:** `GET /practice/accounts/non-leaf`
- **Descripción:** Cuentas que agrupan otras
- **Uso:** Títulos y subtítulos
- **Operador:** `children: { some: {} }`

```bash
curl http://localhost:3000/practice/accounts/non-leaf
```

---

### 13.15 Buscar por código

- **Endpoint:** `GET /practice/accounts/code/:code`
- **Descripción:** Búsqueda por código único

```bash
curl http://localhost:3000/practice/accounts/code/1.1.1.2
```

---

## NIVEL 14 - CONSULTAS RECURSIVAS AVANZADAS

### 14.1 Ruta completa (breadcrumb)

- **Endpoint:** `GET /practice/accounts/:id/path`
- **Descripción:** Desde la cuenta hasta la raíz (navegación)
- **Técnica:** Recursión hacia arriba
- **Uso:** Breadcrumbs de UI

```bash
curl http://localhost:3000/practice/accounts/13/path
```

**Resultado esperado:**

```json
[
  { "id": 1, "code": "1", "name": "ACTIVOS", "level": 1 },
  { "id": 6, "code": "1.1", "name": "ACTIVOS CORRIENTES", "level": 2 },
  { "id": 8, "code": "1.1.1", "name": "EFECTIVO Y EQUIVALENTES", "level": 3 },
  { "id": 12, "code": "1.1.1.2", "name": "BANCOS", "level": 4 },
  { "id": 13, "code": "1.1.1.2.1", "name": "Banco Nacional - CC", "level": 5 }
]
```

**Algoritmo:**

```typescript
let path = [];
let current = await findAccount(id);
while (current) {
  path.unshift(current); // Agregar al inicio
  current = current.parent ? await findAccount(current.parent.id) : null;
}
```

---

### 14.2 Todos los descendientes

- **Endpoint:** `GET /practice/accounts/:id/descendants`
- **Descripción:** Todos los hijos, nietos, bisnietos, etc.
- **Técnica:** Recursión hacia abajo
- **Uso:** Eliminar rama completa, calcular totales

```bash
curl http://localhost:3000/practice/accounts/1/descendants
```

**Algoritmo recursivo:**

```typescript
async function getAllDescendants(parentId) {
  const children = await findChildren(parentId);
  const descendants = [...children];

  for (const child of children) {
    const childDescendants = await getAllDescendants(child.id);
    descendants.push(...childDescendants);
  }

  return descendants;
}
```

---

### 14.3 Todos los ancestros

- **Endpoint:** `GET /practice/accounts/:id/ancestors`
- **Descripción:** Padre, abuelo, bisabuelo, etc.
- **Técnica:** Recursión hacia arriba

```bash
curl http://localhost:3000/practice/accounts/13/ancestors
```

---

### 14.4 Balance consolidado

- **Endpoint:** `GET /practice/accounts/:id/consolidated-balance`
- **Descripción:** Suma del balance de la cuenta + todos sus descendientes
- **Uso:** Reportes financieros agregados

```bash
curl http://localhost:3000/practice/accounts/1/consolidated-balance
```

**Resultado esperado:**

```json
{
  "account": {
    "id": 1,
    "code": "1",
    "name": "ACTIVOS"
  },
  "ownBalance": 0,
  "descendantsBalance": 215000,
  "consolidatedBalance": 215000,
  "descendantsCount": 18
}
```

**Concepto contable:** El balance de "ACTIVOS" es la suma de todos los activos corrientes y no corrientes.

---

### 14.5 Árbol con profundidad máxima

- **Endpoint:** `GET /practice/accounts/tree/max-depth/:depth`
- **Descripción:** Construir árbol hasta N niveles
- **Uso:** Performance (limitar profundidad de carga)

```bash
curl http://localhost:3000/practice/accounts/tree/max-depth/3
```

---

### 14.6 Mover cuenta a nuevo padre

- **Endpoint:** `PATCH /practice/accounts/:id/move`
- **Descripción:** Cambiar la ubicación en la jerarquía (reparenting)
- **Validación:** No permitir mover a sus propios descendientes (evitar ciclos)

```bash
curl -X PATCH http://localhost:3000/practice/accounts/10/move \
  -H "Content-Type: application/json" \
  -d '{"newParentId": 7}'
```

**Validación crítica:**

```typescript
// ❌ NO permitir: Mover cuenta a sus propios descendientes
if (descendientes.includes(newParentId)) {
  throw new Error('Ciclo detectado');
}
```

---

### 14.7 Profundidad máxima del árbol

- **Endpoint:** `GET /practice/accounts/tree/max-depth`
- **Descripción:** Cuántos niveles tiene el árbol
- **Técnica:** `aggregate._max.level`

```bash
curl http://localhost:3000/practice/accounts/tree/max-depth
```

---

### 14.8 Estadísticas por nivel

- **Endpoint:** `GET /practice/accounts/stats/by-level`
- **Descripción:** Conteo y suma de balances por cada nivel

```bash
curl http://localhost:3000/practice/accounts/stats/by-level
```

**Resultado esperado:**

```json
[
  { "level": 1, "_count": 5, "_sum": { "balance": 0 } },
  { "level": 2, "_count": 10, "_sum": { "balance": 0 } },
  { "level": 3, "_count": 15, "_sum": { "balance": 180000 } },
  { "level": 4, "_count": 8, "_sum": { "balance": 125000 } },
  { "level": 5, "_count": 3, "_sum": { "balance": 45000 } }
]
```

---

### 14.9 Buscar en subárbol

- **Endpoint:** `GET /practice/accounts/:id/search/:term`
- **Descripción:** Buscar dentro de una rama específica
- **Uso:** "Buscar dentro de Activos"

```bash
curl http://localhost:3000/practice/accounts/1/search/banco
```

---

### 14.10 Clonar subárbol

- **Endpoint:** `POST /practice/accounts/:id/clone`
- **Descripción:** Duplicar una rama completa
- **Uso:** Plantillas, sucursales

```bash
curl -X POST http://localhost:3000/practice/accounts/6/clone \
  -H "Content-Type: application/json" \
  -d '{"newParentId": null}'
```

---

### 14.11 Obtener hermanos

- **Endpoint:** `GET /practice/accounts/:id/siblings`
- **Descripción:** Cuentas al mismo nivel con el mismo padre

```bash
curl http://localhost:3000/practice/accounts/6/siblings
```

**Ejemplo:** Hermanos de "ACTIVOS CORRIENTES" (1.1):

- "ACTIVOS NO CORRIENTES" (1.2)

---

### 14.12 Validar integridad del árbol

- **Endpoint:** `GET /practice/accounts/validate/integrity`
- **Descripción:** Detectar ciclos e inconsistencias
- **Validaciones:**
  1. No hay ciclos (cuenta no es su propio ancestro)
  2. Niveles consistentes (hijo = padre.level + 1)
  3. Raíces tienen nivel 1

```bash
curl http://localhost:3000/practice/accounts/validate/integrity
```

**Resultado esperado:**

```json
{
  "isValid": true,
  "errors": []
}
```

---

### 14.13 Reporte de balance jerárquico

- **Endpoint:** `GET /practice/accounts/reports/hierarchical-balance`
- **Descripción:** Balance sheet con indentación jerárquica
- **Uso:** Reportes financieros impresos

```bash
curl http://localhost:3000/practice/accounts/reports/hierarchical-balance
```

**Resultado esperado:**

```json
[
  {
    "indent": 0,
    "code": "1",
    "name": "ACTIVOS",
    "consolidatedBalance": 215000
  },
  {
    "indent": 1,
    "code": "1.1",
    "name": "ACTIVOS CORRIENTES",
    "consolidatedBalance": 125000
  },
  {
    "indent": 2,
    "code": "1.1.1",
    "name": "EFECTIVO Y EQUIVALENTES",
    "consolidatedBalance": 50000
  },
  {
    "indent": 3,
    "code": "1.1.1.1",
    "name": "CAJA",
    "consolidatedBalance": 5000
  },
  {
    "indent": 3,
    "code": "1.1.1.2",
    "name": "BANCOS",
    "consolidatedBalance": 45000
  }
]
```

---

### 14.14 Cuentas más profundas

- **Endpoint:** `GET /practice/accounts/deepest`
- **Descripción:** Cuentas en el nivel máximo
- **Uso:** Encontrar cuentas operativas

```bash
curl http://localhost:3000/practice/accounts/deepest
```

---

### 14.15 Comparar dos ramas

- **Endpoint:** `GET /practice/accounts/compare/:id1/:id2`
- **Descripción:** Análisis comparativo entre ramas
- **Uso:** Comparar "Activos" vs "Pasivos"

```bash
curl http://localhost:3000/practice/accounts/compare/1/2
```

---

## CONCEPTOS CLAVE - RELACIONES RECURSIVAS

### Terminología

| Término                       | Definición               | Ejemplo                                       |
| ----------------------------- | ------------------------ | --------------------------------------------- |
| **Raíz (Root)**               | Nodo sin padre           | "ACTIVOS" (nivel 1)                           |
| **Hoja (Leaf)**               | Nodo sin hijos           | "Banco Nacional - CC"                         |
| **Padre (Parent)**            | Nodo del que desciendo   | "BANCOS" es padre de "Banco Nacional - CC"    |
| **Hijo (Child)**              | Nodo que desciende de mí | "ACTIVOS CORRIENTES" es hijo de "ACTIVOS"     |
| **Hermano (Sibling)**         | Nodo con el mismo padre  | "CAJA" y "BANCOS" son hermanos                |
| **Ancestro (Ancestor)**       | Padre, abuelo, etc.      | "ACTIVOS" es ancestro de "Banco Nacional"     |
| **Descendiente (Descendant)** | Hijo, nieto, etc.        | "Banco Nacional" es descendiente de "ACTIVOS" |
| **Nivel (Level)**             | Profundidad en el árbol  | 1 = raíz, 5 = máximo en nuestro caso          |
| **Subárbol (Subtree)**        | Rama completa            | "ACTIVOS CORRIENTES" y todos sus hijos        |

### Patrones de Consulta

#### Patrón 1: Navegación hacia Arriba

```typescript
// Desde hoja hasta raíz (breadcrumb)
let current = cuenta;
const path = [];
while (current) {
  path.unshift(current);
  current = current.parent;
}
```

#### Patrón 2: Navegación hacia Abajo

```typescript
// Todos los descendientes (recursión)
async function getDescendants(parentId) {
  const children = await findChildren(parentId);
  for (const child of children) {
    await getDescendants(child.id);
  }
}
```

#### Patrón 3: Include Anidado (N niveles)

```typescript
// Árbol de 3 niveles
include: {
  children: {
    include: {
      children: true;
    }
  }
}
```

### Consideraciones de Performance

**Problema: N+1 Queries**

```typescript
// ❌ MAL: Query por cada nivel
for (const child of children) {
  const grandchildren = await prisma.account.findMany({
    where: { parentId: child.id },
  });
}
```

**Solución 1: Include Anidado (para pocos niveles)**

```typescript
// ✅ BIEN: Un solo query con include
const tree = await prisma.account.findMany({
  where: { parentId: null },
  include: {
    children: {
      include: {
        children: true,
      },
    },
  },
});
```

**Solución 2: Carga en 2 pasos (para muchos niveles)**

```typescript
// ✅ BIEN: Traer todo, construir árbol en memoria
const allAccounts = await prisma.account.findMany();
const tree = buildTreeInMemory(allAccounts);
```

**Solución 3: Materializar el path (para consultas frecuentes)**

```prisma
model Account {
  // ... campos existentes
  path String  // Ejemplo: "1/1.1/1.1.1/1.1.1.2"
}
```

### Validaciones Críticas

#### 1. Prevenir Ciclos

```typescript
// ❌ MALO: A → B → C → A (ciclo)
// ✅ BUENO: Validar antes de mover
const descendants = await getAllDescendants(accountId);
if (descendants.map((d) => d.id).includes(newParentId)) {
  throw new Error('Ciclo detectado');
}
```

#### 2. Mantener Consistencia de Niveles

```typescript
// Al mover cuenta, actualizar nivel
const newLevel = newParent ? newParent.level + 1 : 1;
```

#### 3. Cascada de Eliminación

```prisma
// En el schema: onDelete: Cascade
// Al eliminar padre, se eliminan hijos automáticamente
```

### Casos de Uso Reales

#### 1. Balance Consolidado

```typescript
// Suma de cuenta + todos sus descendientes
const total =
  cuenta.balance + descendientes.reduce((sum, d) => sum + d.balance, 0);
```

#### 2. Restricciones de Movimiento

```typescript
// Solo cuentas hoja pueden recibir movimientos
if (cuenta.children.length > 0) {
  throw new Error('No se pueden registrar movimientos en cuentas con hijos');
}
```

#### 3. Reportes Jerárquicos

```typescript
// Balance sheet con indentación
function printTree(cuenta, indent = 0) {
  console.log(' '.repeat(indent) + cuenta.name);
  for (const child of cuenta.children) {
    printTree(child, indent + 2);
  }
}
```

---

## COMPARACIÓN: PRISMA VS RAW SQL

### Prisma (Declarativo)

```typescript
// ✅ Type-safe, legible
const tree = await prisma.account.findMany({
  where: { parentId: null },
  include: {
    children: {
      include: {
        children: true,
      },
    },
  },
});
```

### SQL Recursivo (CTE)

```sql
-- Para árboles muy profundos o complejos
WITH RECURSIVE account_tree AS (
  SELECT id, code, name, parentId, 1 as level
  FROM Account
  WHERE parentId IS NULL

  UNION ALL

  SELECT a.id, a.code, a.name, a.parentId, at.level + 1
  FROM Account a
  INNER JOIN account_tree at ON a.parentId = at.id
)
SELECT * FROM account_tree;
```

**Cuándo usar cada uno:**

- **Prisma**: Árboles pequeños/medianos (< 1000 nodos), hasta 5 niveles
- **Raw SQL**: Árboles grandes, profundidad variable, queries muy complejos

---

## EJERCICIOS PRÁCTICOS

### Ejercicio 1: Crear nueva cuenta

Crear "1.1.1.2.4 Banco Regional" bajo "BANCOS"

### Ejercicio 2: Calcular total de ACTIVOS

Sumar el balance de todas las cuentas bajo "ACTIVOS"

### Ejercicio 3: Mover cuenta

Mover "INVENTARIOS" de "ACTIVOS CORRIENTES" a "ACTIVOS NO CORRIENTES"

### Ejercicio 4: Generar código automático

Al crear hijo de "1.1.1", generar automáticamente "1.1.1.4"

### Ejercicio 5: Reporte con indentación

Generar reporte visual con espacios según nivel

---

## RESUMEN FINAL

**Relaciones Recursivas son ideales para:**

- ✅ Estructuras jerárquicas naturales
- ✅ Profundidad conocida o limitada
- ✅ Navegación arriba/abajo del árbol
- ✅ Type safety con TypeScript

**Consideraciones:**

- ⚠️ Performance en árboles muy profundos
- ⚠️ Cuidado con ciclos infinitos
- ⚠️ Validar integridad del árbol
- ⚠️ Considerar Raw SQL para casos extremos

**Próximos pasos:**

- Implementar caché para queries frecuentes
- Agregar column "path" para búsquedas rápidas
- Implementar triggers para mantener consistencia
- Considerar Nested Sets para lecturas intensivas
