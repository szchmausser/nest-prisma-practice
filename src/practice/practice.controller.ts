import {
  Controller,
  Get,
  Query,
  Param,
  ParseIntPipe,
  ParseBoolPipe,
  Put,
  Post,
  Body,
  Patch,
  Delete,
} from '@nestjs/common';
import { PracticeService } from './practice.service';

@Controller('practice')
export class PracticeController {
  constructor(private readonly practiceService: PracticeService) {}

  // ==========================================
  // ENDPOINTS NIVEL 1 - BÁSICOS
  // ==========================================

  /**
   * Obtener todos los usuarios
   */
  @Get('all')
  findAll() {
    return this.practiceService.findAll();
  }

  /**
   * 1.1 Buscar por ID (findUnique)
   */
  @Get('user/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.practiceService.findOne(id);
  }

  // ==========================================
  // ENDPOINTS NIVEL 2 - FILTROS WHERE
  // ==========================================

  /**
   * 2.1 Filtro simple - Usuarios activos
   */
  @Get('active')
  findActiveUsers() {
    return this.practiceService.findActiveUsers();
  }

  /**
   * 2.2 Buscar por email
   */
  @Get('email/:email')
  findByEmail(@Param('email') email: string) {
    return this.practiceService.findByEmail(email);
  }

  /**
   * 2.3 Mayor que (gt)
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
  findUsersByAges(@Query('ages') ages: string) {
    // Convertir string "25,30,35" a array de números
    const agesArray = ages.split(',').map((age) => parseInt(age, 10));
    return this.practiceService.findUsersByAges(agesArray);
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

  // ==========================================
  // ENDPOINTS NIVEL 3 - OPERADORES LÓGICOS
  // ==========================================

  /**
   * 3.1 AND implícito
   * Múltiples campos en where = AND automático
   * Usuarios activos mayores de 30 años
   */
  @Get('active-older-30')
  findActiveUsersOlderThan30() {
    return this.practiceService.findActiveUsersOlderThan30();
  }

  /**
   * 3.3 OR - Al menos una condición debe cumplirse
   * Usuarios menores de 25 O mayores de 40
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
  // NIVEL 4 - ORDENAMIENTO
  // ==========================================

  /**
   * 4.1 Ordenar por edad ascendente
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
   * 4.11 Ordenamiento dinámico
   */
  @Get('ordered/dynamic')
  findAllWithDynamicOrder(
    @Query('field') field: 'name' | 'age' | 'createdAt' | 'email',
    @Query('direction') direction: 'asc' | 'desc' = 'asc',
  ) {
    return this.practiceService.findAllWithDynamicOrder(field, direction);
  }

  // ==========================================
  // NIVEL 5 - PAGINACIÓN
  // ==========================================

  /**
   * 5.1 Primeros 5 usuarios (take)
   */
  @Get('paginated/first-5')
  findFirst5Users() {
    return this.practiceService.findFirst5Users();
  }

  /**
   * 5.2 Saltar primeros 10 usuarios (skip)
   */
  @Get('paginated/skip-10')
  findUsersSkipping10() {
    return this.practiceService.findUsersSkipping10();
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
  // NIVEL 6 - AGREGACIONES
  // ==========================================

  /**
   * 6.1 Contar todos los usuarios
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
   * 6.9 Estadísticas completas de edad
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
  // NIVEL 7 - RELACIONES CON INCLUDE
  // ==========================================

  /**
   * 7.1 Usuarios con sus perfiles (one-to-one)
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
   * 7.5 Usuario con posts y comentarios (nested)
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
  // NIVEL 8 - RELACIONES CON SELECT
  // ==========================================

  /**
   * 8.1 Usuarios con campos específicos y perfil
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
   * 8.5 Usuarios con posts publicados (select)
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
  // NIVEL 9 - CREAR CON RELACIONES
  // ==========================================

  /**
   * 9.1 Crear usuario con perfil
   * POST /practice/create/user-with-profile
   * Body: { email, name, bio, avatar? }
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
  // NIVEL 10 - ACTUALIZAR CON RELACIONES
  // ==========================================

  /**
   * 10.1 Agregar perfil a usuario
   * PATCH /practice/update/user/:id/add-profile
   * Body: { bio, avatar? }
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
   * 10.3 Upsert perfil (crear o actualizar)
   * PUT /practice/update/user/:id/profile
   * Body: { bio, avatar? }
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
}
