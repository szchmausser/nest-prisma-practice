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

## NIVEL 7 - RELACIONES CON INCLUDE

El operador `include` trae **todos los campos** de las relaciones especificadas.

### 7.1 Usuarios con sus perfiles (one-to-one)

- **Método del controlador:** `findUsersWithProfile()`
- **Endpoint:** `GET /practice/relations/users-with-profile`
- **Descripción:** Retorna usuarios con sus perfiles completos (relación one-to-one)
- **Concepto:** Include básico en relación one-to-one

```bash
curl http://localhost:3000/practice/relations/users-with-profile
```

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

### 7.2 Usuarios con sus posts (one-to-many)

- **Método del controlador:** `findUsersWithPosts()`
- **Endpoint:** `GET /practice/relations/users-with-posts`
- **Descripción:** Retorna usuarios con todos sus posts (relación one-to-many)
- **Concepto:** Include básico en relación one-to-many

```bash
curl http://localhost:3000/practice/relations/users-with-posts
```

---

### 7.3 Usuarios con perfil Y posts

- **Método del controlador:** `findUsersWithProfileAndPosts()`
- **Endpoint:** `GET /practice/relations/users-complete`
- **Descripción:** Include múltiple - trae perfil y posts del usuario
- **Concepto:** Múltiples relaciones en un solo query

```bash
curl http://localhost:3000/practice/relations/users-complete
```

---

### 7.4 Posts con comentarios

- **Método del controlador:** `findPostsWithComments()`
- **Endpoint:** `GET /practice/relations/posts-with-comments`
- **Descripción:** Posts con sus comentarios anidados
- **Concepto:** Include anidado simple

```bash
curl http://localhost:3000/practice/relations/posts-with-comments
```

---

### 7.5 Usuario con posts y comentarios (nested)

- **Método del controlador:** `findUsersWithPostsAndComments()`
- **Endpoint:** `GET /practice/relations/users-nested`
- **Descripción:** Usuario → Posts → Comentarios (3 niveles de profundidad)
- **Concepto:** Include anidado múltiple nivel

```bash
curl http://localhost:3000/practice/relations/users-nested
```

---

### 7.6 Usuarios con solo posts publicados

- **Método del controlador:** `findUsersWithPublishedPosts()`
- **Endpoint:** `GET /practice/relations/users-published-posts`
- **Descripción:** Include con filtro `where` en la relación
- **Concepto:** Filtrar datos relacionados

```bash
curl http://localhost:3000/practice/relations/users-published-posts
```

---

### 7.7 Usuarios con posts ordenados por views

- **Método del controlador:** `findUsersWithPostsOrderedByViews()`
- **Endpoint:** `GET /practice/relations/users-posts-by-views`
- **Descripción:** Posts ordenados por número de vistas descendente
- **Concepto:** Ordenamiento en relaciones

```bash
curl http://localhost:3000/practice/relations/users-posts-by-views
```

---

### 7.8 Usuarios con últimos 3 posts

- **Método del controlador:** `findUsersWithLast3Posts()`
- **Endpoint:** `GET /practice/relations/users-last-3-posts`
- **Descripción:** Paginación en relaciones - solo últimos 3 posts por usuario
- **Concepto:** Limitación con `take` en relaciones

```bash
curl http://localhost:3000/practice/relations/users-last-3-posts
```

---

### 7.9 Usuarios con posts filtrados y paginados

- **Método del controlador:** `findUsersWithFilteredPosts()`
- **Endpoint:** `GET /practice/relations/users-filtered-posts`
- **Descripción:** Combina where, orderBy y take en relaciones
- **Concepto:** Filtrado complejo en relaciones

```bash
curl http://localhost:3000/practice/relations/users-filtered-posts
```

---

### 7.10 Usuario específico con todas sus relaciones

- **Método del controlador:** `findUserWithRelations()`
- **Endpoint:** `GET /practice/relations/user/:id/complete`
- **Descripción:** Un usuario con perfil, posts y comentarios de posts
- **Concepto:** Include completo en findUnique

```bash
curl http://localhost:3000/practice/relations/user/1/complete
```

---

### 7.11 Posts con categorías (many-to-many)

- **Método del controlador:** `findPostsWithCategories()`
- **Endpoint:** `GET /practice/relations/posts-with-categories`
- **Descripción:** Posts con categorías a través de tabla intermedia
- **Concepto:** Relación many-to-many con tabla intermedia explícita

```bash
curl http://localhost:3000/practice/relations/posts-with-categories
```

---

### 7.12 Usuarios con sus categorías de interés

- **Método del controlador:** `findUsersWithCategories()`
- **Endpoint:** `GET /practice/relations/users-with-categories`
- **Descripción:** Usuarios con categorías many-to-many
- **Concepto:** Many-to-many desde el otro lado de la relación

```bash
curl http://localhost:3000/practice/relations/users-with-categories
```

---

### 7.13 Posts con autor y comentarios (bidireccional)

- **Método del controlador:** `findPostsWithAuthorAndComments()`
- **Endpoint:** `GET /practice/relations/posts-complete`
- **Descripción:** Post con relación hacia arriba (autor) y hacia abajo (comentarios)
- **Concepto:** Navegación bidireccional de relaciones

```bash
curl http://localhost:3000/practice/relations/posts-complete
```

---

### 7.14 Include profundo (3+ niveles)

- **Método del controlador:** `findUsersDeepInclude()`
- **Endpoint:** `GET /practice/relations/users-deep`
- **Descripción:** Usuario → Profile, Posts → Comentarios, Posts → Categorías
- **Concepto:** Include con múltiples niveles y ramas

```bash
curl http://localhost:3000/practice/relations/users-deep
```

---

### 7.15 Usuarios con conteo de posts

- **Método del controlador:** `findUsersWithPostCount()`
- **Endpoint:** `GET /practice/relations/users-post-count`
- **Descripción:** Usuario con `_count` para contar posts sin traerlos
- **Concepto:** Conteo eficiente sin cargar datos

```bash
curl http://localhost:3000/practice/relations/users-post-count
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

## NIVEL 8 - RELACIONES CON SELECT

El operador `select` permite elegir **campos específicos** tanto del modelo principal como de las relaciones.

### 8.1 Usuarios con campos específicos y perfil

- **Método del controlador:** `findUsersSelectWithProfile()`
- **Endpoint:** `GET /practice/select/users-with-profile`
- **Descripción:** Select de campos específicos del usuario + perfil completo
- **Concepto:** Select básico con relación

```bash
curl http://localhost:3000/practice/select/users-with-profile
```

---

### 8.2 Usuarios con campos específicos del perfil

- **Método del controlador:** `findUsersWithProfileFields()`
- **Endpoint:** `GET /practice/select/users-profile-fields`
- **Descripción:** Select también en la relación (solo bio y avatar)
- **Concepto:** Select anidado para optimizar queries

```bash
curl http://localhost:3000/practice/select/users-profile-fields
```

---

### 8.3 Usuarios con títulos de posts

- **Método del controlador:** `findUsersWithPostTitles()`
- **Endpoint:** `GET /practice/select/users-post-titles`
- **Descripción:** Solo información esencial de posts
- **Concepto:** Reducir payload en one-to-many

```bash
curl http://localhost:3000/practice/select/users-post-titles
```

---

### 8.4 Select anidado (posts y comentarios)

- **Método del controlador:** `findUsersSelectNested()`
- **Endpoint:** `GET /practice/select/users-nested`
- **Descripción:** Select en múltiples niveles: Usuario → Posts → Comentarios
- **Concepto:** Optimización de queries profundos

```bash
curl http://localhost:3000/practice/select/users-nested
```

---

### 8.5 Usuarios con posts publicados (select)

- **Método del controlador:** `findUsersWithPublishedPostsSelect()`
- **Endpoint:** `GET /practice/select/users-published-posts`
- **Descripción:** Select + where en relación
- **Concepto:** Combinar select con filtros

```bash
curl http://localhost:3000/practice/select/users-published-posts
```

---

### 8.6 Usuarios con posts y conteo

- **Método del controlador:** `findUsersWithPostsAndCount()`
- **Endpoint:** `GET /practice/select/users-posts-count`
- **Descripción:** Combina \_count con datos reales limitados
- **Concepto:** Estadísticas + preview de datos

```bash
curl http://localhost:3000/practice/select/users-posts-count
```

---

### 8.7 Posts con nombres de categorías

- **Método del controlador:** `findPostsWithCategoryNames()`
- **Endpoint:** `GET /practice/select/posts-category-names`
- **Descripción:** Solo nombres de categorías en many-to-many
- **Concepto:** Simplificar relaciones complejas

```bash
curl http://localhost:3000/practice/select/posts-category-names
```

---

### 8.8 Vista de lista optimizada de posts

- **Método del controlador:** `findPostsListView()`
- **Endpoint:** `GET /practice/select/posts-list`
- **Descripción:** Query optimizado para mostrar lista de posts
- **Concepto:** Performance en vistas de lista

```bash
curl http://localhost:3000/practice/select/posts-list
```

---

### 8.9 Detalle completo de post

- **Método del controlador:** `findPostDetail()`
- **Endpoint:** `GET /practice/select/post/:id/detail`
- **Descripción:** Toda la información necesaria para vista detalle
- **Concepto:** Query para página de detalle

```bash
curl http://localhost:3000/practice/select/post/1/detail
```

---

### 8.12 Usuario con estadísticas de posts

- **Método del controlador:** `findUserWithStats()`
- **Endpoint:** `GET /practice/select/user/:id/stats`
- **Descripción:** Combina select con aggregate para estadísticas
- **Concepto:** Queries combinados para dashboards

```bash
curl http://localhost:3000/practice/select/user/1/stats
```

---

## NIVEL 9 - CREAR CON RELACIONES

Métodos para crear registros con sus relaciones en una sola operación.

### 9.1 Crear usuario con perfil

- **Método del controlador:** `createUserWithProfile()`
- **Endpoint:** `POST /practice/create/user-with-profile`
- **Descripción:** Crea usuario y perfil simultáneamente (nested create)
- **Concepto:** Transacción implícita one-to-one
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

---

### 9.2 Crear post para usuario existente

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

---

### 9.3 Crear usuario con posts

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

---

### 9.4 Crear post con comentarios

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

---

### 9.5 Crear post con categorías (many-to-many)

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

---

## NIVEL 10 - ACTUALIZAR CON RELACIONES

Métodos para modificar relaciones existentes.

### 10.1 Agregar perfil a usuario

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

---

### 10.2 Actualizar perfil existente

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

---

### 10.3 Upsert perfil (crear o actualizar)

- **Método del controlador:** `upsertUserProfile()`
- **Endpoint:** `PUT /practice/update/user/:id/profile`
- **Descripción:** Crea si no existe, actualiza si existe
- **Concepto:** Upsert en relaciones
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

---

### 10.4 Agregar comentario a post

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

---

### 10.5 Agregar categorías a post

- **Método del controlador:** `addCategoriesToPost()`
- **Endpoint:** `POST /practice/update/post/:id/categories`
- **Descripción:** Asocia categorías adicionales (similar a attach en Laravel)
- **Concepto:** Add en many-to-many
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

---

### 10.6 Eliminar categoría de post

- **Método del controlador:** `removeCategoryFromPost()`
- **Endpoint:** `DELETE /practice/update/post/:postId/category/:categoryId`
- **Descripción:** Desasocia una categoría específica (similar a detach en Laravel)
- **Concepto:** Remove en many-to-many

```bash
curl -X DELETE http://localhost:3000/practice/update/post/1/category/2
```

---

### 10.7 Reemplazar categorías de post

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

---

### 10.11 Incrementar views de post

- **Método del controlador:** `incrementPostViews()`
- **Endpoint:** `POST /practice/update/post/:id/increment-views`
- **Descripción:** Incremento atómico de contador
- **Concepto:** Operaciones atómicas en campos numéricos

```bash
curl -X POST http://localhost:3000/practice/update/post/1/increment-views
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
