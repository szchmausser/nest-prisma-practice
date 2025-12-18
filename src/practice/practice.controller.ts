import {
  Controller,
  Get,
  Query,
  Param,
  ParseIntPipe,
  Put,
  Post,
  Body,
  Patch,
  Delete,
  ParseArrayPipe,
} from '@nestjs/common';
import { PracticeService } from './practice.service';

@Controller('practice')
export class PracticeController {
  constructor(private readonly practiceService: PracticeService) {}

  // ==========================================
  // NIVEL 1: CONSULTAS BÁSICAS
  // Sinopsis: Introducción a la recuperación de datos elemental desde una única tabla.
  // Objetivos: Comprender la diferencia entre búsqueda única y múltiple; manejar resultados nulos.
  // Métodos a enfocar: findMany(), findUnique(), findFirst()
  // ==========================================

  /**
   * 1.1 Obtener todos los usuarios
   * Expone el listado completo de usuarios sin aplicar filtros adicionales.
   */
  @Get('all')
  findAll() {
    return this.practiceService.findAll();
  }

  /**
   * 1.2 Buscar por ID (findUnique)
   * Expone la búsqueda de un único usuario mediante su identificador numérico.
   * Valida que el ID sea un número válido antes de procesar la consulta.
   */
  @Get('user/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.practiceService.findOne(id);
  }

  // ==========================================
  // NIVEL 2: FILTRADO CON WHERE
  // Sinopsis: Uso de la cláusula where para segmentar resultados según criterios específicos.
  // Objetivos: Dominar operadores de comparación (igualdad, desigualad, rangos) y búsqueda de texto.
  // Métodos a enfocar: equals, gt, lt, contains, startsWith, endsWith, in
  // ==========================================

  /**
   * 2.1 Filtro simple - Usuarios activos
   * Endpoint para listar usuarios filtrados por su estado de actividad.
   */
  @Get('active')
  findActiveUsers() {
    return this.practiceService.findActiveUsers();
  }

  /**
   * 2.2 Buscar por email
   * Endpoint para localizar un único usuario mediante su correo electrónico.
   */
  @Get('email/:email')
  findByEmail(@Param('email') email: string) {
    return this.practiceService.findByEmail(email);
  }

  /**
   * 2.3 Mayor que (gt)
   * Endpoint para filtrar usuarios que superan una edad determinada.
   */
  @Get('older-than/:age')
  findUsersOlderThan(@Param('age', ParseIntPipe) age: number) {
    return this.practiceService.findUsersOlderThan(age);
  }

  /**
   * 2.4 Mayor o igual (gte)
   */
  @Get('age-gte/:age')
  findUsersAgeGreaterOrEqual(@Param('age', ParseIntPipe) age: number) {
    return this.practiceService.findUsersAgeGreaterOrEqual(age);
  }

  /**
   * 2.5 Menor que (lt)
   */
  @Get('younger-than/:age')
  findUsersYoungerThan(@Param('age', ParseIntPipe) age: number) {
    return this.practiceService.findUsersYoungerThan(age);
  }

  /**
   * 2.6 Menor o igual (lte)
   */
  @Get('age-lte/:age')
  findUsersAgeLessOrEqual(@Param('age', ParseIntPipe) age: number) {
    return this.practiceService.findUsersAgeLessOrEqual(age);
  }

  /**
   * 2.7 Diferente de (not)
   */
  @Get('not-age/:age')
  findUsersNotAge(@Param('age', ParseIntPipe) age: number) {
    return this.practiceService.findUsersNotAge(age);
  }

  /**
   * 2.8 Valores NULL
   * Endpoint para encontrar usuarios que no tienen una edad registrada.
   */
  @Get('without-age')
  findUsersWithoutAge() {
    return this.practiceService.findUsersWithoutAge();
  }

  /**
   * 2.9 Valores NO NULL
   */
  @Get('with-age')
  findUsersWithAge() {
    return this.practiceService.findUsersWithAge();
  }

  /**
   * 2.10 En lista (in)
   */
  @Get('by-ages')
  // findUsersByAges(@Query('ages') ages: string) {
  //   // Convertir string "25,30,35" a array de números
  //   const agesArray = ages.split(',').map((age) => parseInt(age, 10));
  //   return this.practiceService.findUsersByAges(agesArray);
  // }

  // Misma logica pero con ParseArrayPipe
  // @Get('by-ages')
  findUsersByAges(
    @Query('ages', new ParseArrayPipe({ items: Number, separator: ',' }))
    ages: number[], // <--- Ya llega como array de números
  ) {
    return this.practiceService.findUsersByAges(ages);
  }

  /**
   * 2.11 No en lista (notIn)
   */
  @Get('not-in-ages')
  findUsersNotInAges(@Query('ages') ages: string) {
    const agesArray = ages.split(',').map((age) => parseInt(age, 10));
    return this.practiceService.findUsersNotInAges(agesArray);
  }

  /**
   * 2.12 Contiene texto (contains)
   * Endpoint para búsqueda parcial de nombres.
   */
  @Get('name-contains/:term')
  findUsersByNameContains(@Param('term') term: string) {
    return this.practiceService.findUsersByNameContains(term);
  }

  /**
   * 2.13 Comienza con (startsWith)
   */
  @Get('name-starts-with/:prefix')
  findUsersByNameStartsWith(@Param('prefix') prefix: string) {
    return this.practiceService.findUsersByNameStartsWith(prefix);
  }

  /**
   * 2.14 Termina con (endsWith)
   */
  @Get('name-ends-with/:suffix')
  findUsersByNameEndsWith(@Param('suffix') suffix: string) {
    return this.practiceService.findUsersByNameEndsWith(suffix);
  }

  /**
   * 2.15 Rango de edades
   * Endpoint para filtrar usuarios dentro de un intervalo de edades.
   */
  @Get('age-range')
  findUsersByAgeRange(
    @Query('min', ParseIntPipe) minAge: number,
    @Query('max', ParseIntPipe) maxAge: number,
  ) {
    return this.practiceService.findUsersByAgeRange(minAge, maxAge);
  }

  /**
   * 2.16 Usuarios creados en los últimos N días
   */
  @Get('created-last-days/:days')
  findUsersCreatedInLastDays(@Param('days', ParseIntPipe) days: number) {
    return this.practiceService.findUsersCreatedInLastDays(days);
  }

  /**
   * 2.17 Rango de fechas
   */
  @Get('date-range')
  findUsersByDateRange(
    @Query('start') start: string,
    @Query('end') end: string,
  ) {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return this.practiceService.findUsersByDateRange(startDate, endDate);
  }

  /**
   * 2.18 Estadísticas de usuario
   */
  @Get('stats/user-summary')
  findUserStats() {
    return this.practiceService.findUserStats();
  }

  // ==========================================
  // NIVEL 3: OPERADORES LÓGICOS
  // Sinopsis: Construcción de filtros avanzados mediante la combinación de múltiples condiciones.
  // Objetivos: Implementar lógica booleana compleja (AND, OR, NOT) y anidamiento de condiciones.
  // Métodos a enfocar: AND, OR, NOT
  // ==========================================

  /**
   * 3.1 AND implícito
   * Endpoint que demuestra el comportamiento predeterminado de intersección
   * al definir múltiples criterios de filtrado.
   */
  @Get('active-older-30')
  findActiveUsersOlderThan30() {
    return this.practiceService.findActiveUsersOlderThan30();
  }

  /**
   * 3.2 AND explícito
   * Endpoint que utiliza el operador AND de forma manual para agrupar condiciones.
   */
  @Get('active-older-explicit')
  findActiveUsersOlderThan30Explicit() {
    return this.practiceService.findActiveUsersOlderThan30Explicit();
  }

  /**
   * 3.3 OR - Al menos una condición debe cumplirse
   * Endpoint para filtrar registros por la unión de dos o más criterios.
   */
  @Get('young-or-old')
  findUsersYoungOrOld() {
    return this.practiceService.findUsersYoungOrOld();
  }

  /**
   * 3.4 OR con múltiples campos
   * Usuarios activos O con edad mayor a 50
   */
  @Get('active-or-senior')
  findActiveOrSenior() {
    return this.practiceService.findActiveOrSenior();
  }

  /**
   * 3.5 NOT - Negación de condiciones
   * Usuarios que NO están activos
   */
  @Get('inactive')
  findInactiveUsers() {
    return this.practiceService.findInactiveUsers();
  }

  /**
   * 3.6 NOT con múltiples condiciones
   * Usuarios que NO son jóvenes (no menores de 25)
   */
  @Get('not-young')
  findNotYoungUsers() {
    return this.practiceService.findNotYoungUsers();
  }

  /**
   * 3.7 Combinación AND + OR
   * Usuarios activos que sean jóvenes O mayores
   */
  @Get('active-young-or-old')
  findActiveUsersYoungOrOld() {
    return this.practiceService.findActiveUsersYoungOrOld();
  }

  /**
   * 3.8 Combinación compleja: AND + OR + NOT
   * Usuarios activos, con edad entre 20 y 50, pero NO llamados "Admin"
   */
  @Get('complex-combination')
  findComplexCombination() {
    return this.practiceService.findComplexCombination();
  }

  /**
   * 3.9 Múltiples OR anidados
   * Usuarios que cumplan cualquiera de estas condiciones:
   * - Edad menor a 20
   * - Edad mayor a 50
   * - Sin nombre definido
   */
  @Get('multiple-or')
  findMultipleOrConditions() {
    return this.practiceService.findMultipleOrConditions();
  }

  /**
   * 3.10 Condiciones con campos opcionales (AND + OR)
   * Usuarios activos Y (con edad específica O sin edad definida)
   */
  @Get('active-specific-age/:targetAge')
  findActiveWithSpecificOrNoAge(
    @Param('targetAge', ParseIntPipe) targetAge: number,
  ) {
    return this.practiceService.findActiveWithSpecificOrNoAge(targetAge);
  }

  /**
   * 3.11 Búsqueda flexible por nombre O email
   */
  @Get('search/:term')
  searchUsers(@Param('term') term: string) {
    return this.practiceService.searchUsers(term);
  }

  /**
   * 3.12 Exclusión múltiple con NOT + OR
   * Usuarios que NO sean inactivos NI menores de 18
   */
  @Get('exclude-inactive-minors')
  findUsersExcludingInactiveAndMinors() {
    return this.practiceService.findUsersExcludingInactiveAndMinors();
  }

  /**
   * 3.13 Filtro dinámico con condiciones opcionales
   * Aquí SÍ usamos async porque construimos el objeto where dinámicamente
   */
  @Get('dynamic-filters')
  findUsersWithOptionalFilters(
    @Query('isActive') isActive?: string,
    @Query('minAge') minAge?: string,
    @Query('maxAge') maxAge?: string,
    @Query('searchName') searchName?: string,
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
    if (searchName) {
      filters.searchName = searchName;
    }

    return this.practiceService.findUsersWithOptionalFilters(filters);
  }

  /**
   * 3.14 Combinación avanzada con múltiples niveles
   * (Activo Y mayor de 25) O (Inactivo Y mayor de 40)
   */
  @Get('complex-multi-level')
  findComplexMultiLevel() {
    return this.practiceService.findComplexMultiLevel();
  }

  // ==========================================
  // NIVEL 4: ORDENAMIENTO
  // Sinopsis: Organización de los resultados de la consulta de forma ascendente o descendente.
  // Objetivos: Ordenar por uno o varios campos; gestionar el ordenamiento de valores nulos.
  // Métodos a enfocar: orderBy
  // ==========================================

  /**
   * 4.1 Ordenar por edad ascendente
   * Endpoint que expone la clasificación numérica básica.
   */
  @Get('ordered/age-asc')
  findAllOrderedByAgeAsc() {
    return this.practiceService.findAllOrderedByAgeAsc();
  }

  /**
   * 4.2 Ordenar por edad descendente
   */
  @Get('ordered/age-desc')
  findAllOrderedByAgeDesc() {
    return this.practiceService.findAllOrderedByAgeDesc();
  }

  /**
   * 4.3 Ordenar por nombre alfabéticamente
   */
  @Get('ordered/name')
  findAllOrderedByName() {
    return this.practiceService.findAllOrderedByName();
  }

  /**
   * 4.4 Ordenar por fecha de creación (más recientes primero)
   */
  @Get('ordered/newest')
  findAllOrderedByNewest() {
    return this.practiceService.findAllOrderedByNewest();
  }

  /**
   * 4.5 Ordenar por fecha de creación (más antiguos primero)
   */
  @Get('ordered/oldest')
  findAllOrderedByOldest() {
    return this.practiceService.findAllOrderedByOldest();
  }

  /**
   * 4.6 Ordenamiento múltiple (activo y edad)
   */
  @Get('ordered/active-and-age')
  findAllOrderedByActiveAndAge() {
    return this.practiceService.findAllOrderedByActiveAndAge();
  }

  /**
   * 4.7 Ordenamiento múltiple complejo
   * Endpoint para demostrar la precedencia en ordenamientos de 3 o más campos.
   */
  @Get('ordered/multiple')
  findAllOrderedMultiple() {
    return this.practiceService.findAllOrderedMultiple();
  }

  /**
   * 4.8 Ordenamiento con filtros (activos por edad)
   */
  @Get('ordered/active-by-age')
  findActiveUsersOrderedByAge() {
    return this.practiceService.findActiveUsersOrderedByAge();
  }

  /**
   * 4.9 Ordenamiento con múltiples filtros
   */
  @Get('ordered/filtered-asc')
  findFilteredAndOrdered() {
    return this.practiceService.findFilteredAndOrdered();
  }

  /**
   * 4.10 Manejar valores NULL en ordenamiento
   * Endpoint que ilustra cómo Prisma prioriza los nulos en la ordenación.
   */
  @Get('ordered/age-nulls-last')
  findAllOrderedByAgeNullsLast() {
    return this.practiceService.findAllOrderedByAgeNullsLast();
  }

  /**
   * 4.11 Ordenamiento dinámico
   */
  @Get('ordered/dynamic')
  findAllWithDynamicOrder(
    @Query('field') field: 'name' | 'age' | 'createdAt' | 'email',
    @Query('direction') direction: 'asc' | 'desc' = 'asc',
  ) {
    return this.practiceService.findAllWithDynamicOrder(field, direction);
  }

  /**
   * 4.12 Ordenamiento con selección de campos
   */
  @Get('ordered/names-only')
  findNamesOrderedByAge() {
    return this.practiceService.findNamesOrderedByAge();
  }

  // ==========================================
  // NIVEL 5: PAGINACIÓN
  // Sinopsis: Segmentación de conjuntos de datos para mejorar el rendimiento y la experiencia de usuario.
  // Objetivos: Implementar paginación basada en desplazamiento (skip/take) y entender su funcionamiento.
  // Métodos a enfocar: skip, take, cursor
  // ==========================================

  /**
   * 5.1 Limitar resultados (take)
   * Endpoint que restringe la cantidad de registros devueltos.
   */
  @Get('paginated/first-5')
  findFirst5Users() {
    return this.practiceService.findFirst5Users();
  }

  /**
   * 5.2 Saltar registros (skip)
   * Endpoint que omite los primeros N registros de la tabla.
   */
  @Get('paginated/skip-10')
  findUsersSkipping10() {
    return this.practiceService.findUsersSkipping10();
  }

  /**
   * 5.3 Paginación básica (skip + take)
   * Endpoint que combina salto y límite para devolver una página específica.
   */
  @Get('paginated/page-2')
  findUsersPage2() {
    return this.practiceService.findUsersPage2();
  }

  /**
   * 5.4 Paginación básica (skip + take)
   */
  @Get('paginated/page')
  findUsersByPage(
    @Query('page', ParseIntPipe) page: number,
    @Query('pageSize', ParseIntPipe) pageSize: number,
  ) {
    return this.practiceService.findUsersByPage(page, pageSize);
  }

  /**
   * 5.5 Paginación con ordenamiento
   */
  @Get('paginated/page-ordered')
  findUsersByPageOrdered(
    @Query('page', ParseIntPipe) page: number,
    @Query('pageSize', ParseIntPipe) pageSize: number,
  ) {
    return this.practiceService.findUsersByPageOrdered(page, pageSize);
  }

  /**
   * 5.6 Paginación con filtros (solo activos)
   */
  @Get('paginated/active')
  findActiveUsersPaginated(
    @Query('page', ParseIntPipe) page: number,
    @Query('pageSize', ParseIntPipe) pageSize: number,
  ) {
    return this.practiceService.findActiveUsersPaginated(page, pageSize);
  }

  /**
   * 5.7 Paginación con metadata completa
   */
  @Get('paginated/with-meta')
  findUsersPaginatedWithMeta(
    @Query('page', ParseIntPipe) page: number,
    @Query('pageSize', ParseIntPipe) pageSize: number,
  ) {
    return this.practiceService.findUsersPaginatedWithMeta(page, pageSize);
  }

  /**
   * 5.8 Paginación filtrada con metadata
   */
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

  /**
   * 5.9 Cursor pagination básica
   */
  @Get('paginated/cursor')
  findUsersAfterCursor(
    @Query('cursor', ParseIntPipe) cursorId: number,
    @Query('take', ParseIntPipe) take: number = 10,
  ) {
    return this.practiceService.findUsersAfterCursor(cursorId, take);
  }

  /**
   * 5.10 Cursor pagination completa
   */
  @Get('paginated/cursor-complete')
  findUsersCursorPaginated(
    @Query('cursor') cursor?: string,
    @Query('take', ParseIntPipe) take: number = 10,
  ) {
    const cursorId = cursor ? parseInt(cursor, 10) : undefined;
    return this.practiceService.findUsersCursorPaginated(cursorId, take);
  }

  /**
   * 5.11 Obtener rango específico
   */
  @Get('paginated/range')
  findUsersInRange(
    @Query('from', ParseIntPipe) from: number,
    @Query('to', ParseIntPipe) to: number,
  ) {
    return this.practiceService.findUsersInRange(from, to);
  }

  /**
   * 5.12 Últimos N usuarios
   */
  @Get('paginated/last/:n')
  findLastNUsers(@Param('n', ParseIntPipe) n: number) {
    return this.practiceService.findLastNUsers(n);
  }

  // ==========================================
  // NIVEL 6: AGREGACIONES Y AGRUPACIÓN
  // Sinopsis: Obtención de información estadística y resumen de datos mediante agrupamiento.
  // Objetivos: Realizar cálculos matemáticos (SUM, AVG, COUNT) y filtrar grupos con having.
  // Métodos a enfocar: aggregate(), count(), groupBy(), having
  // ==========================================

  /**
   * 6.1 Contar todos los usuarios
   * Endpoint que expone el volumen total de registros en la tabla.
   */
  @Get('stats/count-all')
  countAllUsers() {
    return this.practiceService.countAllUsers();
  }

  /**
   * 6.2 Contar usuarios activos
   */
  @Get('stats/count-active')
  countActiveUsers() {
    return this.practiceService.countActiveUsers();
  }

  /**
   * 6.3 Contar usuarios activos mayores de 30
   */
  @Get('stats/count-active-older-30')
  countActiveUsersOlderThan30() {
    return this.practiceService.countActiveUsersOlderThan30();
  }

  /**
   * 6.4 Contar usuarios con edad definida
   */
  @Get('stats/count-with-age')
  countUsersWithAge() {
    return this.practiceService.countUsersWithAge();
  }

  /**
   * 6.5 Edad promedio
   * Endpoint para obtener el promedio aritmético de la edad de los usuarios.
   */
  @Get('stats/average-age')
  getAverageAge() {
    return this.practiceService.getAverageAge();
  }

  /**
   * 6.6 Suma de edades
   */
  @Get('stats/sum-ages')
  getSumOfAges() {
    return this.practiceService.getSumOfAges();
  }

  /**
   * 6.7 Edad mínima
   */
  @Get('stats/min-age')
  getMinAge() {
    return this.practiceService.getMinAge();
  }

  /**
   * 6.8 Edad máxima
   */
  @Get('stats/max-age')
  getMaxAge() {
    return this.practiceService.getMaxAge();
  }

  /**
   * 6.9 Aggregate múltiple
   * Endpoint que devuelve un reporte completo de métricas de edad en una sola respuesta.
   */
  @Get('stats/age-stats')
  getUserAgeStats() {
    return this.practiceService.getUserAgeStats();
  }

  /**
   * 6.10 Estadísticas de usuarios activos
   */
  @Get('stats/active-stats')
  getActiveUsersStats() {
    return this.practiceService.getActiveUsersStats();
  }

  /**
   * 6.11 Agrupar por estado activo
   */
  @Get('stats/group-by-active')
  getUsersByActiveStatus() {
    return this.practiceService.getUsersByActiveStatus();
  }

  /**
   * 6.12 Estadísticas agrupadas por activo
   */
  @Get('stats/group-stats')
  getUserStatsGroupedByActive() {
    return this.practiceService.getUserStatsGroupedByActive();
  }

  /**
   * 6.13 GroupBy con having (filtro después de agrupar)
   * Endpoint que filtra grupos basándose en agregaciones calculadas.
   */
  @Get('group/active-more-than-5')
  getActiveGroupsWithMoreThan5() {
    return this.practiceService.getActiveGroupsWithMoreThan5();
  }

  /**
   * 6.14 GroupBy con where y having
   * Endpoint que combina filtrado previo a la agrupación y posterior a ella.
   */
  @Get('group/age-filtered')
  getAgeGroupsFiltered() {
    return this.practiceService.getAgeGroupsFiltered();
  }

  /**
   * 6.15 Dashboard completo con estadísticas
   */
  @Get('stats/dashboard')
  getDashboardStats() {
    return this.practiceService.getDashboardStats();
  }

  /**
   * 6.16 Usuarios por categoría de edad
   */
  @Get('stats/age-categories')
  getUsersByAgeCategory() {
    return this.practiceService.getUsersByAgeCategory();
  }

  /**
   * 6.17 Rango de fechas de creación
   */
  @Get('stats/creation-range')
  getCreationDateRange() {
    return this.practiceService.getCreationDateRange();
  }

  /**
   * 6.18 Usuarios creados por periodo
   */
  @Get('stats/created-by-period')
  getUsersCreatedByPeriod() {
    return this.practiceService.getUsersCreatedByPeriod();
  }

  // AGREGAR AL FINAL DE practice.controller.ts (después del NIVEL 6)

  // ==========================================
  // NIVEL 7: RELACIONES E INTEGRIDAD
  // Sinopsis: Carga de modelos relacionados y gestión de vínculos entre tablas.
  // Objetivos: Dominar la carga de relaciones (1:1, 1:n, n:m) de forma plana y anidada.
  // Métodos a enfocar: include
  // ==========================================

  /**
   * 7.1 Include básico - ONE-TO-ONE
   * Endpoint que demuestra la recuperación de perfiles secundarios junto al usuario principal.
   */
  @Get('relations/users-with-profile')
  findUsersWithProfile() {
    return this.practiceService.findUsersWithProfile();
  }

  /**
   * 7.2 Usuarios con sus posts (one-to-many)
   */
  @Get('relations/users-with-posts')
  findUsersWithPosts() {
    return this.practiceService.findUsersWithPosts();
  }

  /**
   * 7.3 Usuarios con perfil Y posts
   */
  @Get('relations/users-complete')
  findUsersWithProfileAndPosts() {
    return this.practiceService.findUsersWithProfileAndPosts();
  }

  /**
   * 7.4 Posts con comentarios
   */
  @Get('relations/posts-with-comments')
  findPostsWithComments() {
    return this.practiceService.findPostsWithComments();
  }

  /**
   * 7.5 Include anidado múltiple nivel
   * Endpoint para navegar a través de múltiples capas de datos relacionados.
   */
  @Get('relations/users-nested')
  findUsersWithPostsAndComments() {
    return this.practiceService.findUsersWithPostsAndComments();
  }

  /**
   * 7.6 Usuarios con solo posts publicados
   */
  @Get('relations/users-published-posts')
  findUsersWithPublishedPosts() {
    return this.practiceService.findUsersWithPublishedPosts();
  }

  /**
   * 7.7 Usuarios con posts ordenados por views
   */
  @Get('relations/users-posts-by-views')
  findUsersWithPostsOrderedByViews() {
    return this.practiceService.findUsersWithPostsOrderedByViews();
  }

  /**
   * 7.8 Usuarios con últimos 3 posts
   */
  @Get('relations/users-last-3-posts')
  findUsersWithLast3Posts() {
    return this.practiceService.findUsersWithLast3Posts();
  }

  /**
   * 7.9 Usuarios con posts filtrados y paginados
   */
  @Get('relations/users-filtered-posts')
  findUsersWithFilteredPosts() {
    return this.practiceService.findUsersWithFilteredPosts();
  }

  /**
   * 7.10 Usuario específico con todas sus relaciones
   */
  @Get('relations/user/:id/complete')
  findUserWithRelations(@Param('id', ParseIntPipe) userId: number) {
    return this.practiceService.findUserWithRelations(userId);
  }

  /**
   * 7.11 Posts con categorías (many-to-many)
   */
  @Get('relations/posts-with-categories')
  findPostsWithCategories() {
    return this.practiceService.findPostsWithCategories();
  }

  /**
   * 7.12 Usuarios con sus categorías de interés
   */
  @Get('relations/users-with-categories')
  findUsersWithCategories() {
    return this.practiceService.findUsersWithCategories();
  }

  /**
   * 7.13 Posts con autor y comentarios (bidireccional)
   */
  @Get('relations/posts-complete')
  findPostsWithAuthorAndComments() {
    return this.practiceService.findPostsWithAuthorAndComments();
  }

  /**
   * 7.14 Include profundo (3+ niveles)
   */
  @Get('relations/users-deep')
  findUsersDeepInclude() {
    return this.practiceService.findUsersDeepInclude();
  }

  /**
   * 7.15 Usuarios con conteo de posts
   */
  @Get('relations/users-post-count')
  findUsersWithPostCount() {
    return this.practiceService.findUsersWithPostCount();
  }

  // ==========================================
  // NIVEL 8: SELECCIÓN Y PROYECCIÓN
  // Sinopsis: Optimización de la transferencia de datos mediante la selección de campos.
  // Objetivos: Diferenciar entre include (añadir) y select (reemplazar); proyectar datos de relaciones.
  // Métodos a enfocar: select
  // ==========================================

  /**
   * 8.1 Select básico con relación
   * Endpoint que demuestra cómo recuperar solo los campos necesarios del usuario
   * junto a su modelo relacionado.
   */
  @Get('select/users-with-profile')
  findUsersSelectWithProfile() {
    return this.practiceService.findUsersSelectWithProfile();
  }

  /**
   * 8.2 Usuarios con campos específicos del perfil
   */
  @Get('select/users-profile-fields')
  findUsersWithProfileFields() {
    return this.practiceService.findUsersWithProfileFields();
  }

  /**
   * 8.3 Usuarios con títulos de posts
   */
  @Get('select/users-post-titles')
  findUsersWithPostTitles() {
    return this.practiceService.findUsersWithPostTitles();
  }

  /**
   * 8.4 Select anidado (posts y comentarios)
   */
  @Get('select/users-nested')
  findUsersSelectNested() {
    return this.practiceService.findUsersSelectNested();
  }

  /**
   * 8.5 Select con filtros en relación
   * Endpoint que ilustra la proyección selectiva combinada con condicionales en las relaciones.
   */
  @Get('select/users-published-posts')
  findUsersWithPublishedPostsSelect() {
    return this.practiceService.findUsersWithPublishedPostsSelect();
  }

  /**
   * 8.6 Usuarios con posts y conteo
   */
  @Get('select/users-posts-count')
  findUsersWithPostsAndCount() {
    return this.practiceService.findUsersWithPostsAndCount();
  }

  /**
   * 8.7 Posts con nombres de categorías
   */
  @Get('select/posts-category-names')
  findPostsWithCategoryNames() {
    return this.practiceService.findPostsWithCategoryNames();
  }

  /**
   * 8.8 Vista de lista optimizada de posts
   */
  @Get('select/posts-list')
  findPostsListView() {
    return this.practiceService.findPostsListView();
  }

  /**
   * 8.9 Detalle completo de post
   */
  @Get('select/post/:id/detail')
  findPostDetail(@Param('id', ParseIntPipe) postId: number) {
    return this.practiceService.findPostDetail(postId);
  }

  /**
   * 8.12 Usuario con estadísticas de posts
   */
  @Get('select/user/:id/stats')
  findUserWithStats(@Param('id', ParseIntPipe) userId: number) {
    return this.practiceService.findUserWithStats(userId);
  }

  // ==========================================
  // NIVEL 9: ESCRITURAS RELACIONADAS
  // Sinopsis: Creación y vinculación de múltiples registros en una sola transacción.
  // Objetivos: Realizar inserciones anidadas (nested create) y vincular registros existentes (connect).
  // Métodos a enfocar: create, connect, connectOrCreate
  // ==========================================

  /**
   * 9.1 Crear usuario con perfil (nested create)
   * Endpoint que realiza una inserción atómica de dos entidades vinculadas.
   */
  @Post('create/user-with-profile')
  createUserWithProfile(
    @Body() data: { email: string; name: string; bio: string; avatar?: string },
  ) {
    return this.practiceService.createUserWithProfile(data);
  }

  /**
   * 9.2 Crear post para usuario existente
   * POST /practice/create/post/:userId
   * Body: { title, content, published? }
   */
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

  /**
   * 9.3 Crear usuario con posts
   * POST /practice/create/user-with-posts
   * Body: { email, name, posts: [{title, content}] }
   */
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

  /**
   * 9.4 Crear post con comentarios
   * POST /practice/create/post-with-comments/:userId
   * Body: { title, content, comments: [{content, authorName}] }
   */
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

  /**
   * 9.5 Crear post con categorías (many-to-many)
   * POST /practice/create/post-with-categories/:userId
   * Body: { title, content, categoryIds: [1,2,3] }
   */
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

  // ==========================================
  // NIVEL 10: ACTUALIZACIONES RELACIONADAS
  // Sinopsis: Modificación de registros vinculados y mantenimiento de la integridad referencial.
  // Objetivos: Gestionar el ciclo de vida de las relaciones (crear, actualizar, desconectar y sincronizar).
  // Métodos a enfocar: update, upsert, connect, disconnect, deleteMany
  // ==========================================

  /**
   * 10.1 Agregar perfil a usuario existente (create)
   * Endpoint para vincular un perfil nuevo a un usuario que ya existe.
   */
  @Patch('update/user/:id/add-profile')
  addProfileToUser(
    @Param('id', ParseIntPipe) userId: number,
    @Body() data: { bio: string; avatar?: string },
  ) {
    return this.practiceService.addProfileToUser(userId, data);
  }

  /**
   * 10.2 Actualizar perfil existente
   * PATCH /practice/update/user/:id/profile
   * Body: { bio?, avatar? }
   */
  @Patch('update/user/:id/profile')
  updateUserProfile(
    @Param('id', ParseIntPipe) userId: number,
    @Body() data: { bio?: string; avatar?: string },
  ) {
    return this.practiceService.updateUserProfile(userId, data);
  }

  /**
   * 10.3 Upsert en relación (crear o actualizar)
   * Endpoint de idempotencia que asegura la existencia de un perfil para el usuario.
   */
  @Put('update/user/:id/profile')
  upsertUserProfile(
    @Param('id', ParseIntPipe) userId: number,
    @Body() data: { bio: string; avatar?: string },
  ) {
    return this.practiceService.upsertUserProfile(userId, data);
  }

  /**
   * 10.4 Agregar comentario a post
   * POST /practice/update/post/:id/comment
   * Body: { content, authorName }
   */
  @Post('update/post/:id/comment')
  addCommentToPost(
    @Param('id', ParseIntPipe) postId: number,
    @Body() data: { content: string; authorName: string },
  ) {
    return this.practiceService.addCommentToPost(postId, data);
  }

  /**
   * 10.5 Agregar categorías a post
   * POST /practice/update/post/:id/categories
   * Body: { categoryIds: [1,2,3] }
   */
  @Post('update/post/:id/categories')
  addCategoriesToPost(
    @Param('id', ParseIntPipe) postId: number,
    @Body() data: { categoryIds: number[] },
  ) {
    return this.practiceService.addCategoriesToPost(postId, data.categoryIds);
  }

  /**
   * 10.6 Eliminar categoría de post
   * DELETE /practice/update/post/:postId/category/:categoryId
   */
  @Delete('update/post/:postId/category/:categoryId')
  removeCategoryFromPost(
    @Param('postId', ParseIntPipe) postId: number,
    @Param('categoryId', ParseIntPipe) categoryId: number,
  ) {
    return this.practiceService.removeCategoryFromPost(postId, categoryId);
  }

  /**
   * 10.7 Reemplazar categorías de post
   * PUT /practice/update/post/:id/categories
   * Body: { categoryIds: [4,5,6] }
   */
  @Put('update/post/:id/categories')
  replacePostCategories(
    @Param('id', ParseIntPipe) postId: number,
    @Body() data: { categoryIds: number[] },
  ) {
    return this.practiceService.replacePostCategories(postId, data.categoryIds);
  }

  /**
   * 10.11 Incrementar views de post
   * POST /practice/update/post/:id/increment-views
   */
  @Post('update/post/:id/increment-views')
  incrementPostViews(@Param('id', ParseIntPipe) postId: number) {
    return this.practiceService.incrementPostViews(postId);
  }

  // ==========================================
  // NIVEL 11: FILTRADO POR RELACIONES (RELATIONAL FILTERS)
  // Sinopsis: Segmentación de datos basada en propiedades de sus modelos asociados.
  // Objetivos: Filtrar registros utilizando cuantificadores (some, every, none) y atravesar capas.
  // Métodos a enfocar: some, every, none, is, isNot
  // ==========================================

  /**
   * 11.1 Usuarios que tienen posts
   */
  @Get('filter/users-with-posts')
  findUsersWithAnyPost() {
    return this.practiceService.findUsersWithAnyPost();
  }

  /**
   * 11.2 Usuarios sin posts
   */
  @Get('filter/users-without-posts')
  findUsersWithoutPosts() {
    return this.practiceService.findUsersWithoutPosts();
  }

  /**
   * 11.3 Usuarios con al menos un post publicado
   */
  @Get('filter/users-with-published-post')
  findUsersWithPublishedPost() {
    return this.practiceService.findUsersWithPublishedPost();
  }

  /**
   * 11.4 Usuarios con posts populares (>200 views)
   */
  @Get('filter/users-with-popular-posts')
  findUsersWithPopularPosts() {
    return this.practiceService.findUsersWithPopularPosts();
  }

  /**
   * 11.5 Usuarios donde TODOS sus posts están publicados
   */
  @Get('filter/users-all-posts-published')
  findUsersWithAllPostsPublished() {
    return this.practiceService.findUsersWithAllPostsPublished();
  }

  /**
   * 11.6 Posts que tienen comentarios
   */
  @Get('filter/posts-with-comments')
  findPostsHavingComments() {
    return this.practiceService.findPostsHavingComments();
  }

  /**
   * 11.7 Posts sin comentarios
   */
  @Get('filter/posts-without-comments')
  findPostsWithoutCommentsList() {
    return this.practiceService.findPostsWithoutCommentsList();
  }

  /**
   * 11.8 Usuarios con posts en categoría específica
   */
  @Get('filter/users-by-category/:categoryId')
  findUsersByCategory(@Param('categoryId', ParseIntPipe) categoryId: number) {
    return this.practiceService.findUsersByCategory(categoryId);
  }

  /**
   * 11.9 Posts de autores activos
   */
  @Get('filter/posts-from-active-authors')
  findPostsFromActiveAuthors() {
    return this.practiceService.findPostsFromActiveAuthors();
  }

  /**
   * 11.10 Usuarios con perfil Y posts publicados
   */
  @Get('filter/users-profile-and-posts')
  findUsersWithProfileAndPublishedPosts() {
    return this.practiceService.findUsersWithProfileAndPublishedPosts();
  }

  /**
   * 11.11 Posts con comentarios de autor específico
   */
  @Get('filter/posts-with-comments-from/:authorName')
  findPostsWithCommentsFromAuthor(@Param('authorName') authorName: string) {
    return this.practiceService.findPostsWithCommentsFromAuthor(authorName);
  }

  /**
   * 11.12 Usuarios activos con posts recientes
   */
  @Get('filter/active-users-recent-posts/:days')
  findActiveUsersWithRecentPosts(@Param('days', ParseIntPipe) days: number) {
    return this.practiceService.findActiveUsersWithRecentPosts(days);
  }

  /**
   * 11.13 Posts con múltiples categorías
   * Filtra posts que tengan al menos N categorías asociadas
   * Parámetro: min = cantidad mínima de categorías requeridas
   */
  @Get('filter/posts-multiple-categories/:min')
  findPostsWithMultipleCategories(@Param('min', ParseIntPipe) min: number) {
    return this.practiceService.findPostsWithMultipleCategories(min);
  }

  /**
   * 11.14 Usuarios sin perfil pero con posts
   */
  @Get('filter/users-no-profile-with-posts')
  findUsersWithoutProfileButWithPosts() {
    return this.practiceService.findUsersWithoutProfileButWithPosts();
  }

  /**
   * 11.15 Posts populares de usuarios activos en categoría
   */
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

  /**
   * 11.16 Categorías con posts publicados
   */
  @Get('filter/categories-with-published-posts')
  findCategoriesWithPublishedPosts() {
    return this.practiceService.findCategoriesWithPublishedPosts();
  }

  /**
   * 11.17 Usuarios con posts sin comentarios
   */
  @Get('filter/users-posts-no-comments')
  findUsersWithPostsWithoutComments() {
    return this.practiceService.findUsersWithPostsWithoutComments();
  }

  /**
   * 11.18 Usuarios engaged (con actividad)
   */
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

  // ==========================================
  // NIVEL 12: CONSULTAS AVANZADAS Y DASHBOARDS
  // Sinopsis: Orquestación de múltiples técnicas para resolver requerimientos de negocio complejos.
  // Objetivos: Combinar agregaciones, proyecciones y filtros; optimizar con Promise.all().
  // Métodos a enfocar: Promise.all(), aggregate(), select, include
  // ==========================================

  /**
   * 12.1 Búsqueda full-text
   */
  @Get('advanced/search/:term')
  fullTextSearch(@Param('term') searchTerm: string) {
    return this.practiceService.fullTextSearch(searchTerm);
  }

  /**
   * 12.2 Usuarios con estadísticas de posts
   */
  @Get('advanced/users-with-stats')
  getUsersWithPostStats() {
    return this.practiceService.getUsersWithPostStats();
  }

  /**
   * 12.3 Top autores por views
   */
  @Get('advanced/top-authors')
  getTopAuthorsByViews(@Query('limit', ParseIntPipe) limit: number = 10) {
    return this.practiceService.getTopAuthorsByViews(limit);
  }

  /**
   * 12.4 Posts relacionados
   */
  @Get('advanced/related-posts/:postId')
  findRelatedPosts(
    @Param('postId', ParseIntPipe) postId: number,
    @Query('limit', ParseIntPipe) limit: number = 5,
  ) {
    return this.practiceService.findRelatedPosts(postId, limit);
  }

  /**
   * 12.5 Feed de actividad
   */
  @Get('advanced/activity-feed')
  getActivityFeed(
    @Query('days', ParseIntPipe) days: number = 7,
    @Query('limit', ParseIntPipe) limit: number = 20,
  ) {
    return this.practiceService.getActivityFeed(days, limit);
  }

  /**
   * 12.6 Dashboard de categorías
   */
  @Get('advanced/category-dashboard')
  getCategoryDashboard() {
    return this.practiceService.getCategoryDashboard();
  }

  /**
   * 12.7 Análisis de engagement
   */
  @Get('advanced/engagement-analysis')
  getEngagementAnalysis() {
    return this.practiceService.getEngagementAnalysis();
  }

  /**
   * 12.8 Usuarios similares
   */
  @Get('advanced/similar-users/:userId')
  findSimilarUsers(
    @Param('userId', ParseIntPipe) userId: number,
    @Query('limit', ParseIntPipe) limit: number = 5,
  ) {
    return this.practiceService.findSimilarUsers(userId, limit);
  }

  /**
   * 12.9 Reporte completo de usuario
   */
  @Get('advanced/user-report/:userId')
  getUserReport(@Param('userId', ParseIntPipe) userId: number) {
    return this.practiceService.getUserReport(userId);
  }

  /**
   * 12.10 Posts trending
   */
  @Get('advanced/trending-posts')
  getTrendingPosts(
    @Query('days', ParseIntPipe) days: number = 7,
    @Query('limit', ParseIntPipe) limit: number = 10,
  ) {
    return this.practiceService.getTrendingPosts(days, limit);
  }

  // ==========================================
  // NIVEL 13 - RELACIONES RECURSIVAS BÁSICAS
  // ==========================================

  /**
   * 13.1 Todas las cuentas (lista plana)
   */
  @Get('accounts/all')
  findAllAccounts() {
    return this.practiceService.findAllAccounts();
  }

  /**
   * 13.2 Cuentas raíz (nivel 1)
   */
  @Get('accounts/root')
  findRootAccounts() {
    return this.practiceService.findRootAccounts();
  }

  /**
   * 13.3 Cuenta con hijos directos
   */
  @Get('accounts/:id/with-children')
  findAccountWithChildren(@Param('id', ParseIntPipe) accountId: number) {
    return this.practiceService.findAccountWithChildren(accountId);
  }

  /**
   * 13.4 Cuenta con su padre
   */
  @Get('accounts/:id/with-parent')
  findAccountWithParent(@Param('id', ParseIntPipe) accountId: number) {
    return this.practiceService.findAccountWithParent(accountId);
  }

  /**
   * 13.5 Cuenta con padre e hijos
   */
  @Get('accounts/:id/context')
  findAccountWithParentAndChildren(
    @Param('id', ParseIntPipe) accountId: number,
  ) {
    return this.practiceService.findAccountWithParentAndChildren(accountId);
  }

  /**
   * 13.6 Cuentas por nivel
   */
  @Get('accounts/level/:level')
  findAccountsByLevel(@Param('level', ParseIntPipe) level: number) {
    return this.practiceService.findAccountsByLevel(level);
  }

  /**
   * 13.7 Cuentas por tipo
   */
  @Get('accounts/type/:type')
  findAccountsByType(@Param('type') type: string) {
    return this.practiceService.findAccountsByType(type);
  }

  /**
   * 13.8 Árbol de 2 niveles
   */
  @Get('accounts/tree/two-levels')
  findAccountTreeTwoLevels() {
    return this.practiceService.findAccountTreeTwoLevels();
  }

  /**
   * 13.9 Árbol de 3 niveles
   */
  @Get('accounts/tree/three-levels')
  findAccountTreeThreeLevels() {
    return this.practiceService.findAccountTreeThreeLevels();
  }

  /**
   * 13.10 Árbol completo (5 niveles)
   */
  @Get('accounts/tree/complete')
  findAccountTreeComplete() {
    return this.practiceService.findAccountTreeComplete();
  }

  /**
   * 13.11 Contar hijos directos
   */
  @Get('accounts/:id/count-children')
  countDirectChildren(@Param('id', ParseIntPipe) accountId: number) {
    return this.practiceService.countDirectChildren(accountId);
  }

  /**
   * 13.12 Verificar si tiene hijos
   */
  @Get('accounts/:id/has-children')
  accountHasChildren(@Param('id', ParseIntPipe) accountId: number) {
    return this.practiceService.accountHasChildren(accountId);
  }

  /**
   * 13.13 Cuentas hoja (sin hijos)
   */
  @Get('accounts/leaf')
  findLeafAccounts() {
    return this.practiceService.findLeafAccounts();
  }

  /**
   * 13.14 Cuentas no-hoja (con hijos)
   */
  @Get('accounts/non-leaf')
  findNonLeafAccounts() {
    return this.practiceService.findNonLeafAccounts();
  }

  /**
   * 13.15 Buscar por código
   */
  @Get('accounts/code/:code')
  findAccountByCode(@Param('code') code: string) {
    return this.practiceService.findAccountByCode(code);
  }

  // ==========================================
  // NIVEL 14 - RELACIONES RECURSIVAS AVANZADAS
  // ==========================================

  /**
   * 14.1 Ruta completa (breadcrumb)
   */
  @Get('accounts/:id/path')
  getAccountPath(@Param('id', ParseIntPipe) accountId: number) {
    return this.practiceService.getAccountPath(accountId);
  }

  /**
   * 14.2 Todos los descendientes
   */
  @Get('accounts/:id/descendants')
  getAllDescendants(@Param('id', ParseIntPipe) accountId: number) {
    return this.practiceService.getAllDescendants(accountId);
  }

  /**
   * 14.3 Todos los ancestros
   */
  @Get('accounts/:id/ancestors')
  getAllAncestors(@Param('id', ParseIntPipe) accountId: number) {
    return this.practiceService.getAllAncestors(accountId);
  }

  /**
   * 14.4 Balance consolidado
   */
  @Get('accounts/:id/consolidated-balance')
  getConsolidatedBalance(@Param('id', ParseIntPipe) accountId: number) {
    return this.practiceService.getConsolidatedBalance(accountId);
  }

  /**
   * 14.5 Árbol con profundidad máxima
   */
  @Get('accounts/tree/max-depth/:depth')
  getAccountTreeWithMaxDepth(@Param('depth', ParseIntPipe) maxDepth: number) {
    return this.practiceService.getAccountTreeWithMaxDepth(maxDepth);
  }

  /**
   * 14.6 Mover cuenta a nuevo padre
   */
  @Patch('accounts/:id/move')
  moveAccountToNewParent(
    @Param('id', ParseIntPipe) accountId: number,
    @Body() data: { newParentId: number | null },
  ) {
    return this.practiceService.moveAccountToNewParent(
      accountId,
      data.newParentId,
    );
  }

  /**
   * 14.7 Profundidad máxima del árbol
   */
  @Get('accounts/tree/max-depth')
  getMaxTreeDepth() {
    return this.practiceService.getMaxTreeDepth();
  }

  /**
   * 14.8 Estadísticas por nivel
   */
  @Get('accounts/stats/by-level')
  getStatsByLevel() {
    return this.practiceService.getStatsByLevel();
  }

  /**
   * 14.9 Buscar en subárbol
   */
  @Get('accounts/:id/search/:term')
  searchInSubtree(
    @Param('id', ParseIntPipe) rootAccountId: number,
    @Param('term') searchTerm: string,
  ) {
    return this.practiceService.searchInSubtree(rootAccountId, searchTerm);
  }

  /**
   * 14.10 Clonar subárbol
   */
  @Post('accounts/:id/clone')
  cloneSubtree(
    @Param('id', ParseIntPipe) accountId: number,
    @Body() data: { newParentId: number | null },
  ) {
    return this.practiceService.cloneSubtree(accountId, data.newParentId);
  }

  /**
   * 14.11 Obtener hermanos
   */
  @Get('accounts/:id/siblings')
  getAccountSiblings(@Param('id', ParseIntPipe) accountId: number) {
    return this.practiceService.getAccountSiblings(accountId);
  }

  /**
   * 14.12 Validar integridad del árbol
   */
  @Get('accounts/validate/integrity')
  validateTreeIntegrity() {
    return this.practiceService.validateTreeIntegrity();
  }

  /**
   * 14.13 Reporte de balance jerárquico
   */
  @Get('accounts/reports/hierarchical-balance')
  getHierarchicalBalanceReport() {
    return this.practiceService.getHierarchicalBalanceReport();
  }

  /**
   * 14.14 Cuentas más profundas
   */
  @Get('accounts/deepest')
  getDeepestAccounts() {
    return this.practiceService.getDeepestAccounts();
  }

  /**
   * 14.15 Comparar dos ramas
   */
  @Get('accounts/compare/:id1/:id2')
  compareBranches(
    @Param('id1', ParseIntPipe) accountId1: number,
    @Param('id2', ParseIntPipe) accountId2: number,
  ) {
    return this.practiceService.compareBranches(accountId1, accountId2);
  }
}
