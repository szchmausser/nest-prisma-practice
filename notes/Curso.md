# Documentación de Endpoints - Practice API

## 2.4 Ejemplos de uso de los endpoints

A continuación se detallan todos los endpoints disponibles con sus métodos del controlador correspondientes y ejemplos de uso.

---

## NIVEL 1 - BÁSICOS

### 1.1 Obtener todos los usuarios

- **Método del controlador:** `findAll()`
- **Endpoint:** `GET /practice/all`
- **Descripción:** Retorna todos los usuarios de la base de datos

```bash
curl http://localhost:3000/practice/all
```

### 1.2 Buscar usuario por ID

- **Método del controlador:** `findOne()`
- **Endpoint:** `GET /practice/user/:id`
- **Descripción:** Busca un usuario específico por su ID (findUnique)

```bash
curl http://localhost:3000/practice/user/1
```

---

## NIVEL 2 - FILTROS WHERE

### 2.1 Usuarios activos

- **Método del controlador:** `findActiveUsers()`
- **Endpoint:** `GET /practice/active`
- **Descripción:** Filtra usuarios con `isActive = true`

```bash
curl http://localhost:3000/practice/active
```

### 2.2 Buscar por email

- **Método del controlador:** `findByEmail()`
- **Endpoint:** `GET /practice/email/:email`
- **Descripción:** Busca un usuario por su dirección de email

```bash
curl http://localhost:3000/practice/email/juan.perez@email.com
```

### 2.3 Usuarios mayores que una edad (gt)

- **Método del controlador:** `findUsersOlderThan()`
- **Endpoint:** `GET /practice/older-than/:age`
- **Descripción:** Filtra usuarios con edad mayor que el valor especificado

```bash
curl http://localhost:3000/practice/older-than/30
```

### 2.4 Usuarios con edad mayor o igual (gte)

- **Método del controlador:** `findUsersAgeGreaterOrEqual()`
- **Endpoint:** `GET /practice/age-gte/:age`
- **Descripción:** Filtra usuarios con edad mayor o igual al valor especificado

```bash
curl http://localhost:3000/practice/age-gte/30
```

### 2.5 Usuarios menores que una edad (lt)

- **Método del controlador:** `findUsersYoungerThan()`
- **Endpoint:** `GET /practice/younger-than/:age`
- **Descripción:** Filtra usuarios con edad menor que el valor especificado

```bash
curl http://localhost:3000/practice/younger-than/25
```

### 2.6 Usuarios con edad menor o igual (lte)

- **Método del controlador:** `findUsersAgeLessOrEqual()`
- **Endpoint:** `GET /practice/age-lte/:age`
- **Descripción:** Filtra usuarios con edad menor o igual al valor especificado

```bash
curl http://localhost:3000/practice/age-lte/25
```

### 2.7 Usuarios con edad diferente de (not)

- **Método del controlador:** `findUsersNotAge()`
- **Endpoint:** `GET /practice/not-age/:age`
- **Descripción:** Filtra usuarios cuya edad NO sea igual al valor especificado

```bash
curl http://localhost:3000/practice/not-age/30
```

### 2.8 Usuarios sin edad definida (NULL)

- **Método del controlador:** `findUsersWithoutAge()`
- **Endpoint:** `GET /practice/without-age`
- **Descripción:** Filtra usuarios con edad `null`

```bash
curl http://localhost:3000/practice/without-age
```

### 2.9 Usuarios con edad definida (NOT NULL)

- **Método del controlador:** `findUsersWithAge()`
- **Endpoint:** `GET /practice/with-age`
- **Descripción:** Filtra usuarios con edad diferente de `null`

```bash
curl http://localhost:3000/practice/with-age
```

### 2.10 Usuarios con edades en lista (in)

- **Método del controlador:** `findUsersByAges()`
- **Endpoint:** `GET /practice/by-ages?ages=...`
- **Descripción:** Filtra usuarios cuya edad esté en la lista especificada

```bash
curl http://localhost:3000/practice/by-ages?ages=25,30,35
```

### 2.11 Usuarios con edades NO en lista (notIn)

- **Método del controlador:** `findUsersNotInAges()`
- **Endpoint:** `GET /practice/not-in-ages?ages=...`
- **Descripción:** Filtra usuarios cuya edad NO esté en la lista especificada

```bash
curl http://localhost:3000/practice/not-in-ages?ages=25,30,35
```

### 2.12 Nombre contiene texto (contains)

- **Método del controlador:** `findUsersByNameContains()`
- **Endpoint:** `GET /practice/name-contains/:term`
- **Descripción:** Filtra usuarios cuyo nombre contenga el texto especificado

```bash
curl http://localhost:3000/practice/name-contains/Juan
```

### 2.13 Nombre comienza con (startsWith)

- **Método del controlador:** `findUsersByNameStartsWith()`
- **Endpoint:** `GET /practice/name-starts-with/:prefix`
- **Descripción:** Filtra usuarios cuyo nombre comience con el prefijo especificado

```bash
curl http://localhost:3000/practice/name-starts-with/Maria
```

### 2.14 Nombre termina con (endsWith)

- **Método del controlador:** `findUsersByNameEndsWith()`
- **Endpoint:** `GET /practice/name-ends-with/:suffix`
- **Descripción:** Filtra usuarios cuyo nombre termine con el sufijo especificado

```bash
curl http://localhost:3000/practice/name-ends-with/ez
```

### 2.15 Usuarios en rango de edades

- **Método del controlador:** `findUsersByAgeRange()`
- **Endpoint:** `GET /practice/age-range?min=...&max=...`
- **Descripción:** Filtra usuarios con edad entre los valores mínimo y máximo

```bash
curl http://localhost:3000/practice/age-range?min=25&max=40
```

### 2.16 Usuarios creados recientemente

- **Método del controlador:** `findUsersCreatedInLastDays()`
- **Endpoint:** `GET /practice/created-last-days/:days`
- **Descripción:** Filtra usuarios creados en los últimos N días

```bash
curl http://localhost:3000/practice/created-last-days/7
```

---

## NIVEL 3 - OPERADORES LÓGICOS

### 3.1 AND implícito - Activos mayores de 30

- **Método del controlador:** `findActiveUsersOlderThan30()`
- **Endpoint:** `GET /practice/active-older-30`
- **Descripción:** Filtra usuarios activos Y mayores de 30 años (AND implícito)

```bash
curl http://localhost:3000/practice/active-older-30
```

### 3.3 OR - Jóvenes o mayores

- **Método del controlador:** `findUsersYoungOrOld()`
- **Endpoint:** `GET /practice/young-or-old`
- **Descripción:** Filtra usuarios menores de 25 O mayores de 40

```bash
curl http://localhost:3000/practice/young-or-old
```

### 3.4 OR con múltiples campos

- **Método del controlador:** `findActiveOrSenior()`
- **Endpoint:** `GET /practice/active-or-senior`
- **Descripción:** Filtra usuarios activos O con edad mayor a 50

```bash
curl http://localhost:3000/practice/active-or-senior
```

### 3.5 NOT - Usuarios inactivos

- **Método del controlador:** `findInactiveUsers()`
- **Endpoint:** `GET /practice/inactive`
- **Descripción:** Filtra usuarios que NO están activos

```bash
curl http://localhost:3000/practice/inactive
```

### 3.6 NOT con múltiples condiciones

- **Método del controlador:** `findNotYoungUsers()`
- **Endpoint:** `GET /practice/not-young`
- **Descripción:** Filtra usuarios que NO son menores de 25 años

```bash
curl http://localhost:3000/practice/not-young
```

### 3.7 Combinación AND + OR

- **Método del controlador:** `findActiveUsersYoungOrOld()`
- **Endpoint:** `GET /practice/active-young-or-old`
- **Descripción:** Filtra usuarios activos que sean jóvenes (<25) O mayores (>40)

```bash
curl http://localhost:3000/practice/active-young-or-old
```

### 3.8 Combinación compleja: AND + OR + NOT

- **Método del controlador:** `findComplexCombination()`
- **Endpoint:** `GET /practice/complex-combination`
- **Descripción:** Filtra usuarios activos, con edad entre 20 y 50, pero NO llamados "Admin"

```bash
curl http://localhost:3000/practice/complex-combination
```

### 3.9 Múltiples OR anidados

- **Método del controlador:** `findMultipleOrConditions()`
- **Endpoint:** `GET /practice/multiple-or`
- **Descripción:** Filtra usuarios que cumplan cualquiera de estas condiciones: edad <20, edad >50, o sin nombre

```bash
curl http://localhost:3000/practice/multiple-or
```

### 3.10 Condiciones con campos opcionales

- **Método del controlador:** `findActiveWithSpecificOrNoAge()`
- **Endpoint:** `GET /practice/active-specific-age/:targetAge`
- **Descripción:** Filtra usuarios activos Y (con edad específica O sin edad definida)

```bash
curl http://localhost:3000/practice/active-specific-age/30
```

### 3.11 Búsqueda flexible por nombre O email

- **Método del controlador:** `searchUsers()`
- **Endpoint:** `GET /practice/search/:term`
- **Descripción:** Busca usuarios donde el término aparezca en nombre O email

```bash
curl http://localhost:3000/practice/search/test
```

### 3.12 Exclusión múltiple con NOT + OR

- **Método del controlador:** `findUsersExcludingInactiveAndMinors()`
- **Endpoint:** `GET /practice/exclude-inactive-minors`
- **Descripción:** Filtra usuarios que NO sean inactivos NI menores de 18

```bash
curl http://localhost:3000/practice/exclude-inactive-minors
```

### 3.13 Filtro dinámico con condiciones opcionales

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

### 3.14 Combinación avanzada con múltiples niveles

- **Método del controlador:** `findComplexMultiLevel()`
- **Endpoint:** `GET /practice/complex-multi-level`
- **Descripción:** Filtra usuarios con lógica compleja: (Activo Y mayor de 25) O (Inactivo Y mayor de 40)

```bash
curl http://localhost:3000/practice/complex-multi-level
```

---

## NIVEL 4 - ORDENAMIENTO (ORDER BY)

### 4.1 Ordenar por edad ascendente

- **Método del controlador:** `findAllOrderedByAgeAsc()`
- **Endpoint:** `GET /practice/ordered/age-asc`
- **Descripción:** Retorna usuarios ordenados por edad de menor a mayor

```bash
curl http://localhost:3000/practice/ordered/age-asc
```

### 4.2 Ordenar por edad descendente

- **Método del controlador:** `findAllOrderedByAgeDesc()`
- **Endpoint:** `GET /practice/ordered/age-desc`
- **Descripción:** Retorna usuarios ordenados por edad de mayor a menor

```bash
curl http://localhost:3000/practice/ordered/age-desc
```

### 4.3 Ordenar por nombre alfabéticamente

- **Método del controlador:** `findAllOrderedByName()`
- **Endpoint:** `GET /practice/ordered/name`
- **Descripción:** Retorna usuarios ordenados por nombre en orden alfabético

```bash
curl http://localhost:3000/practice/ordered/name
```

### 4.4 Ordenar por fecha de creación (más recientes primero)

- **Método del controlador:** `findAllOrderedByNewest()`
- **Endpoint:** `GET /practice/ordered/newest`
- **Descripción:** Retorna usuarios ordenados por fecha de creación, más recientes primero

```bash
curl http://localhost:3000/practice/ordered/newest
```

### 4.5 Ordenar por fecha de creación (más antiguos primero)

- **Método del controlador:** `findAllOrderedByOldest()`
- **Endpoint:** `GET /practice/ordered/oldest`
- **Descripción:** Retorna usuarios ordenados por fecha de creación, más antiguos primero

```bash
curl http://localhost:3000/practice/ordered/oldest
```

### 4.6 Ordenamiento múltiple (activo y edad)

- **Método del controlador:** `findAllOrderedByActiveAndAge()`
- **Endpoint:** `GET /practice/ordered/active-and-age`
- **Descripción:** Retorna usuarios ordenados por estado activo (descendente) y luego por edad (ascendente)

```bash
curl http://localhost:3000/practice/ordered/active-and-age
```

### 4.7 Ordenamiento múltiple complejo

- **Método del controlador:** `findAllOrderedMultiple()`
- **Endpoint:** `GET /practice/ordered/multiple`
- **Descripción:** Retorna usuarios ordenados por activo, edad y nombre

```bash
curl http://localhost:3000/practice/ordered/multiple
```

### 4.8 Ordenamiento con filtros (activos por edad)

- **Método del controlador:** `findActiveUsersOrderedByAge()`
- **Endpoint:** `GET /practice/ordered/active-by-age`
- **Descripción:** Retorna usuarios activos ordenados por edad

```bash
curl http://localhost:3000/practice/ordered/active-by-age
```

### 4.11 Ordenamiento dinámico

- **Método del controlador:** `findAllWithDynamicOrder()`
- **Endpoint:** `GET /practice/ordered/dynamic`
- **Descripción:** Permite ordenar dinámicamente por campo y dirección
- **Parámetros:**
  - `field`: name | age | createdAt | email
  - `direction`: asc | desc (default: asc)

```bash
curl "http://localhost:3000/practice/ordered/dynamic?field=age&direction=desc"
```

---

## NIVEL 5 - PAGINACIÓN (SKIP Y TAKE)

### 5.1 Primeros 5 usuarios (take)

- **Método del controlador:** `findFirst5Users()`
- **Endpoint:** `GET /practice/paginated/first-5`
- **Descripción:** Retorna solo los primeros 5 usuarios

```bash
curl http://localhost:3000/practice/paginated/first-5
```

### 5.2 Saltar primeros 10 usuarios (skip)

- **Método del controlador:** `findUsersSkipping10()`
- **Endpoint:** `GET /practice/paginated/skip-10`
- **Descripción:** Salta los primeros 10 usuarios y retorna el resto

```bash
curl http://localhost:3000/practice/paginated/skip-10
```

### 5.4 Paginación básica (skip + take)

- **Método del controlador:** `findUsersByPage()`
- **Endpoint:** `GET /practice/paginated/page`
- **Descripción:** Retorna una página específica de usuarios
- **Parámetros:**
  - `page`: número de página (1-based)
  - `pageSize`: tamaño de página

```bash
curl "http://localhost:3000/practice/paginated/page?page=2&pageSize=10"
```

### 5.5 Paginación con ordenamiento

- **Método del controlador:** `findUsersByPageOrdered()`
- **Endpoint:** `GET /practice/paginated/page-ordered`
- **Descripción:** Retorna una página de usuarios ordenados por edad
- **Parámetros:**
  - `page`: número de página
  - `pageSize`: tamaño de página

```bash
curl "http://localhost:3000/practice/paginated/page-ordered?page=2&pageSize=10"
```

### 5.6 Paginación con filtros (solo activos)

- **Método del controlador:** `findActiveUsersPaginated()`
- **Endpoint:** `GET /practice/paginated/active`
- **Descripción:** Retorna una página de usuarios activos
- **Parámetros:**
  - `page`: número de página
  - `pageSize`: tamaño de página

```bash
curl "http://localhost:3000/practice/paginated/active?page=1&pageSize=10"
```

### 5.7 Paginación con metadata completa

- **Método del controlador:** `findUsersPaginatedWithMeta()`
- **Endpoint:** `GET /practice/paginated/with-meta`
- **Descripción:** Retorna usuarios con metadata de paginación (total, páginas, etc.)
- **Parámetros:**
  - `page`: número de página
  - `pageSize`: tamaño de página

```bash
curl "http://localhost:3000/practice/paginated/with-meta?page=1&pageSize=10"
```

### 5.8 Paginación filtrada con metadata

- **Método del controlador:** `findFilteredUsersPaginated()`
- **Endpoint:** `GET /practice/paginated/filtered`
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

---

## NIVEL 6 - AGREGACIONES (COUNT, AGGREGATE, GROUPBY)

### 6.1 Contar todos los usuarios

- **Método del controlador:** `countAllUsers()`
- **Endpoint:** `GET /practice/stats/count-all`
- **Descripción:** Retorna el total de usuarios en la base de datos

```bash
curl http://localhost:3000/practice/stats/count-all
```

### 6.2 Contar usuarios activos

- **Método del controlador:** `countActiveUsers()`
- **Endpoint:** `GET /practice/stats/count-active`
- **Descripción:** Retorna el total de usuarios activos

```bash
curl http://localhost:3000/practice/stats/count-active
```

### 6.3 Contar usuarios activos mayores de 30

- **Método del controlador:** `countActiveUsersOlderThan30()`
- **Endpoint:** `GET /practice/stats/count-active-older-30`
- **Descripción:** Retorna el total de usuarios activos mayores de 30 años

```bash
curl http://localhost:3000/practice/stats/count-active-older-30
```

### 6.4 Contar usuarios con edad definida

- **Método del controlador:** `countUsersWithAge()`
- **Endpoint:** `GET /practice/stats/count-with-age`
- **Descripción:** Retorna el total de usuarios que tienen edad definida

```bash
curl http://localhost:3000/practice/stats/count-with-age
```

### 6.5 Edad promedio

- **Método del controlador:** `getAverageAge()`
- **Endpoint:** `GET /practice/stats/average-age`
- **Descripción:** Retorna la edad promedio de todos los usuarios

```bash
curl http://localhost:3000/practice/stats/average-age
```

### 6.6 Suma de edades

- **Método del controlador:** `getSumOfAges()`
- **Endpoint:** `GET /practice/stats/sum-ages`
- **Descripción:** Retorna la suma de todas las edades

```bash
curl http://localhost:3000/practice/stats/sum-ages
```

### 6.7 Edad mínima

- **Método del controlador:** `getMinAge()`
- **Endpoint:** `GET /practice/stats/min-age`
- **Descripción:** Retorna la edad mínima entre todos los usuarios

```bash
curl http://localhost:3000/practice/stats/min-age
```

### 6.8 Edad máxima

- **Método del controlador:** `getMaxAge()`
- **Endpoint:** `GET /practice/stats/max-age`
- **Descripción:** Retorna la edad máxima entre todos los usuarios

```bash
curl http://localhost:3000/practice/stats/max-age
```

### 6.9 Estadísticas completas de edad

- **Método del controlador:** `getUserAgeStats()`
- **Endpoint:** `GET /practice/stats/age-stats`
- **Descripción:** Retorna estadísticas completas: total, promedio, mínima, máxima, suma de edades

```bash
curl http://localhost:3000/practice/stats/age-stats
```

### 6.10 Estadísticas de usuarios activos

- **Método del controlador:** `getActiveUsersStats()`
- **Endpoint:** `GET /practice/stats/active-stats`
- **Descripción:** Retorna estadísticas solo de usuarios activos

```bash
curl http://localhost:3000/practice/stats/active-stats
```

### 6.11 Agrupar por estado activo

- **Método del controlador:** `getUsersByActiveStatus()`
- **Endpoint:** `GET /practice/stats/group-by-active`
- **Descripción:** Agrupa usuarios por estado activo y cuenta cuántos hay en cada grupo

```bash
curl http://localhost:3000/practice/stats/group-by-active
```

### 6.12 Estadísticas agrupadas por activo

- **Método del controlador:** `getUserStatsGroupedByActive()`
- **Endpoint:** `GET /practice/stats/group-stats`
- **Descripción:** Agrupa por estado activo con estadísticas de edad por grupo

```bash
curl http://localhost:3000/practice/stats/group-stats
```

### 6.15 Dashboard completo con estadísticas

- **Método del controlador:** `getDashboardStats()`
- **Endpoint:** `GET /practice/stats/dashboard`
- **Descripción:** Retorna un dashboard completo con múltiples estadísticas del sistema

```bash
curl http://localhost:3000/practice/stats/dashboard
```

### 6.16 Usuarios por categoría de edad

- **Método del controlador:** `getUsersByAgeCategory()`
- **Endpoint:** `GET /practice/stats/age-categories`
- **Descripción:** Clasifica usuarios por categorías de edad: jóvenes (<25), adultos (25-39), seniors (40+)

```bash
curl http://localhost:3000/practice/stats/age-categories
```

### 6.17 Rango de fechas de creación

- **Método del controlador:** `getCreationDateRange()`
- **Endpoint:** `GET /practice/stats/creation-range`
- **Descripción:** Retorna la fecha del primer y último usuario creado

```bash
curl http://localhost:3000/practice/stats/creation-range
```

### 6.18 Usuarios creados por periodo

- **Método del controlador:** `getUsersCreatedByPeriod()`
- **Endpoint:** `GET /practice/stats/created-by-period`
- **Descripción:** Retorna cantidad de usuarios creados en los últimos 7, 30 y 90 días

```bash
curl http://localhost:3000/practice/stats/created-by-period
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

| Operador | Descripción | Ejemplo |
|----------|-------------|---------|
| `equals` | Igualdad exacta | `{ age: 30 }` |
| `gt` | Mayor que | `{ age: { gt: 30 } }` |
| `gte` | Mayor o igual | `{ age: { gte: 30 } }` |
| `lt` | Menor que | `{ age: { lt: 30 } }` |
| `lte` | Menor o igual | `{ age: { lte: 30 } }` |
| `not` | Diferente de | `{ age: { not: 30 } }` |
| `in` | En lista | `{ age: { in: [20, 30, 40] } }` |
| `notIn` | No en lista | `{ age: { notIn: [20, 30, 40] } }` |

### Operadores de Texto

| Operador | Descripción | Ejemplo |
|----------|-------------|---------|
| `contains` | Contiene texto | `{ name: { contains: "Juan" } }` |
| `startsWith` | Comienza con | `{ name: { startsWith: "Mar" } }` |
| `endsWith` | Termina con | `{ name: { endsWith: "ía" } }` |
| `mode: 'insensitive'` | Sin mayúsculas/minúsculas | `{ name: { contains: "juan", mode: 'insensitive' } }` |

### Operadores Lógicos

| Operador | Descripción | Ejemplo |
|----------|-------------|---------|
| `AND` | Todas las condiciones | `{ AND: [{ isActive: true }, { age: { gt: 18 } }] }` |
| `OR` | Al menos una condición | `{ OR: [{ age: { lt: 25 } }, { age: { gt: 60 } }] }` |
| `NOT` | Niega condición | `{ NOT: { isActive: false } }` |

### Valores Especiales

| Operador | Descripción | Ejemplo |
|----------|-------------|---------|
| `null` | Valor nulo | `{ age: null }` |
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
