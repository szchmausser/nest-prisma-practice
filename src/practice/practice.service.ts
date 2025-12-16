// src/practice/practice.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { User } from 'generated/prisma/client';

@Injectable()
export class PracticeService {
  constructor(private prisma: PrismaService) {}

  // ==========================================
  // NIVEL 1: CONSULTAS BÁSICAS
  // ==========================================

  /**
   * Obtener todos los usuarios
   * Sin async porque solo retornamos la promesa directamente
   */
  findAll() {
    return this.prisma.user.findMany();
  }

  /**
   * 1.1 Buscar por ID (findUnique)
   */
  findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  // ==========================================
  // NIVEL 2: FILTRADO CON WHERE
  // ==========================================

  /**
   * 2.1 Filtro simple - Usuarios activos
   */
  findActiveUsers() {
    return this.prisma.user.findMany({
      where: {
        isActive: true,
      },
    });
  }

  /**
   * 2.2 Buscar por email
   */
  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  /**
   * 2.3 Mayor que (gt)
   */
  findUsersOlderThan(age: number) {
    return this.prisma.user.findMany({
      where: {
        age: { gt: age },
      },
    });
  }

  /**
   * 2.4 Mayor o igual (gte)
   */
  findUsersAgeGreaterOrEqual(age: number) {
    return this.prisma.user.findMany({
      where: {
        age: { gte: age },
      },
    });
  }

  /**
   * 2.5 Menor que (lt)
   */
  findUsersYoungerThan(age: number) {
    return this.prisma.user.findMany({
      where: {
        age: { lt: age },
      },
    });
  }

  /**
   * 2.6 Menor o igual (lte)
   */
  findUsersAgeLessOrEqual(age: number) {
    return this.prisma.user.findMany({
      where: {
        age: { lte: age },
      },
    });
  }

  /**
   * 2.7 Diferente de (not)
   */
  findUsersNotAge(age: number) {
    return this.prisma.user.findMany({
      where: {
        age: { not: age },
      },
    });
  }

  /**
   * 2.8 Valores NULL
   */
  findUsersWithoutAge() {
    return this.prisma.user.findMany({
      where: {
        age: null,
      },
    });
  }

  /**
   * 2.9 Valores NO NULL
   */
  findUsersWithAge() {
    return this.prisma.user.findMany({
      where: {
        age: { not: null },
      },
    });
  }

  /**
   * 2.10 En lista (in)
   */
  findUsersByAges(ages: number[]) {
    return this.prisma.user.findMany({
      where: {
        age: { in: ages },
      },
    });
  }

  /**
   * 2.11 No en lista (notIn)
   */
  findUsersNotInAges(ages: number[]) {
    return this.prisma.user.findMany({
      where: {
        age: { notIn: ages },
      },
    });
  }

  // ==========================================
  // OPERADORES DE TEXTO
  // ==========================================

  /**
   * 2.12 Contiene texto (contains)
   */
  findUsersByNameContains(searchTerm: string) {
    return this.prisma.user.findMany({
      where: {
        name: { contains: searchTerm },
      },
    });
  }

  /**
   * 2.13 Comienza con (startsWith)
   */
  findUsersByNameStartsWith(prefix: string) {
    return this.prisma.user.findMany({
      where: {
        name: { startsWith: prefix },
      },
    });
  }

  /**
   * 2.14 Termina con (endsWith)
   */
  findUsersByNameEndsWith(suffix: string) {
    return this.prisma.user.findMany({
      where: {
        name: { endsWith: suffix },
      },
    });
  }

  // ==========================================
  // OPERADORES DE RANGO
  // ==========================================

  /**
   * 2.15 Rango de edades
   */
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

  /**
   * 2.16 Usuarios creados en los últimos N días
   */
  findUsersCreatedInLastDays(days: number) {
    const date = new Date();
    date.setDate(date.getDate() - days);

    return this.prisma.user.findMany({
      where: {
        createdAt: { gte: date },
      },
    });
  }

  /**
   * 2.17 Rango de fechas
   */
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

  // ==========================================
  // EJEMPLO CON ASYNC (cuando SÍ lo necesitas)
  // ==========================================

  /**
   * Aquí SÍ usamos async porque necesitamos await
   * para transformar los datos antes de retornarlos
   */
  async findActiveUsersWithCount() {
    const users = await this.prisma.user.findMany({
      where: { isActive: true },
    });

    return {
      total: users.length,
      users: users,
    };
  }

  /**
   * Otro ejemplo donde async es necesario
   * porque hacemos múltiples operaciones
   */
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

  // ==========================================
  // NIVEL 3: OPERADORES LÓGICOS (AND, OR, NOT)
  // ==========================================

  /**
   * 3.1 AND implícito
   * Múltiples campos en where = AND automático
   * Usuarios activos mayores de 30 años
   */
  findActiveUsersOlderThan30() {
    return this.prisma.user.findMany({
      where: {
        isActive: true,
        age: { gt: 30 },
      },
    });
  }

  /**
   * 3.2 AND explícito
   * Mismo resultado, pero usando AND explícito
   */
  findActiveUsersOlderThan30Explicit() {
    return this.prisma.user.findMany({
      where: {
        AND: [{ isActive: true }, { age: { gt: 30 } }],
      },
    });
  }

  /**
   * 3.3 OR - Al menos una condición debe cumplirse
   * Usuarios menores de 25 O mayores de 40
   */
  findUsersYoungOrOld() {
    return this.prisma.user.findMany({
      where: {
        OR: [{ age: { lt: 25 } }, { age: { gt: 40 } }],
      },
    });
  }

  /**
   * 3.4 OR con múltiples campos
   * Usuarios activos O con edad mayor a 50
   */
  findActiveOrSenior() {
    return this.prisma.user.findMany({
      where: {
        OR: [{ isActive: true }, { age: { gt: 50 } }],
      },
    });
  }

  /**
   * 3.5 NOT - Negación de condiciones
   * Usuarios que NO están activos
   */
  findInactiveUsers() {
    return this.prisma.user.findMany({
      where: {
        NOT: {
          isActive: true,
        },
      },
    });
  }

  /**
   * 3.6 NOT con múltiples condiciones
   * Usuarios que NO son jóvenes (no menores de 25)
   */
  findNotYoungUsers() {
    return this.prisma.user.findMany({
      where: {
        NOT: {
          age: { lt: 25 },
        },
      },
    });
  }

  /**
   * 3.7 Combinación AND + OR
   * Usuarios activos que sean jóvenes O mayores
   */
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

  /**
   * 3.8 Combinación compleja: AND + OR + NOT
   * Usuarios activos, con edad entre 20 y 50, pero NO llamados "Admin"
   */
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

  /**
   * 3.9 Múltiples OR anidados
   * Usuarios que cumplan cualquiera de estas condiciones:
   * - Edad menor a 20
   * - Edad mayor a 50
   * - Sin nombre definido
   */
  findMultipleOrConditions() {
    return this.prisma.user.findMany({
      where: {
        OR: [{ age: { lt: 20 } }, { age: { gt: 50 } }, { name: null }],
      },
    });
  }

  /**
   * 3.10 Condiciones con campos opcionales
   * Usuarios activos Y (con edad específica O sin edad definida)
   */
  findActiveWithSpecificOrNoAge(targetAge: number) {
    return this.prisma.user.findMany({
      where: {
        isActive: true,
        OR: [{ age: targetAge }, { age: null }],
      },
    });
  }

  /**
   * 3.11 Búsqueda flexible por nombre O email
   */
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

  /**
   * 3.12 Exclusión múltiple con NOT + OR
   * Usuarios que NO sean inactivos NI menores de 18
   */
  findUsersExcludingInactiveAndMinors() {
    return this.prisma.user.findMany({
      where: {
        NOT: {
          OR: [{ isActive: false }, { age: { lt: 18 } }],
        },
      },
    });
  }

  /**
   * 3.13 Filtro dinámico con condiciones opcionales
   * Aquí SÍ usamos async porque construimos el objeto where dinámicamente
   */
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

  /**
   * 3.14 Combinación avanzada con múltiples niveles
   * (Activo Y mayor de 25) O (Inactivo Y mayor de 40)
   */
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

  // ==========================================
  // NIVEL 4: ORDENAMIENTO (ORDER BY)
  // ==========================================

  /**
   * 4.1 Ordenar por un campo - Ascendente
   * Usuarios ordenados por edad de menor a mayor
   * SQL: SELECT * FROM User ORDER BY age ASC;
   */
  findAllOrderedByAgeAsc() {
    return this.prisma.user.findMany({
      orderBy: {
        age: 'asc', // ascendente: 18, 21, 25, 30...
      },
    });
  }

  /**
   * 4.2 Ordenar por un campo - Descendente
   * Usuarios ordenados por edad de mayor a menor
   * SQL: SELECT * FROM User ORDER BY age DESC;
   */
  findAllOrderedByAgeDesc() {
    return this.prisma.user.findMany({
      orderBy: {
        age: 'desc', // descendente: 55, 52, 48, 45...
      },
    });
  }

  /**
   * 4.3 Ordenar por nombre alfabéticamente
   * SQL: SELECT * FROM User ORDER BY name ASC;
   */
  findAllOrderedByName() {
    return this.prisma.user.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }

  /**
   * 4.4 Ordenar por fecha de creación (más recientes primero)
   * SQL: SELECT * FROM User ORDER BY createdAt DESC;
   */
  findAllOrderedByNewest() {
    return this.prisma.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * 4.5 Ordenar por fecha de creación (más antiguos primero)
   * SQL: SELECT * FROM User ORDER BY createdAt ASC;
   */
  findAllOrderedByOldest() {
    return this.prisma.user.findMany({
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  /**
   * 4.6 Ordenamiento múltiple (varios campos)
   * Primero por estado activo, luego por edad
   * SQL: SELECT * FROM User ORDER BY isActive DESC, age ASC;
   */
  findAllOrderedByActiveAndAge() {
    return this.prisma.user.findMany({
      orderBy: [
        { isActive: 'desc' }, // Primero activos (true antes que false)
        { age: 'asc' }, // Luego por edad ascendente
      ],
    });
  }

  /**
   * 4.7 Ordenamiento múltiple complejo
   * Por estado, luego por edad, luego por nombre
   * SQL: SELECT * FROM User ORDER BY isActive DESC, age DESC, name ASC;
   */
  findAllOrderedMultiple() {
    return this.prisma.user.findMany({
      orderBy: [{ isActive: 'desc' }, { age: 'desc' }, { name: 'asc' }],
    });
  }

  /**
   * 4.8 Ordenamiento con filtros
   * Usuarios activos ordenados por edad
   */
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

  /**
   * 4.9 Ordenamiento con múltiples filtros
   * Usuarios activos mayores de 25, ordenados por fecha de creación
   */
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

  /**
   * 4.10 Manejar valores NULL en ordenamiento
   * Los NULL aparecerán al final en orden ascendente
   * y al principio en orden descendente
   */
  findAllOrderedByAgeNullsLast() {
    return this.prisma.user.findMany({
      orderBy: {
        age: 'asc', // NULL aparecerán al final
      },
    });
  }

  /**
   * 4.11 Ordenamiento dinámico
   * Permite cambiar el campo y dirección de ordenamiento
   */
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

  /**
   * 4.12 Ordenamiento con selección de campos
   * Solo traer ciertos campos, ordenados
   */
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

  // ==========================================
  // NIVEL 5: PAGINACIÓN (SKIP Y TAKE)
  // ==========================================

  /**
   * 5.1 Limitar resultados (take)
   * Obtener solo los primeros N usuarios
   * SQL: SELECT * FROM User LIMIT 5;
   */
  findFirst5Users() {
    return this.prisma.user.findMany({
      take: 5,
    });
  }

  /**
   * 5.2 Saltar registros (skip)
   * Saltar los primeros N usuarios
   * SQL: SELECT * FROM User OFFSET 10;
   */
  findUsersSkipping10() {
    return this.prisma.user.findMany({
      skip: 10,
    });
  }

  /**
   * 5.3 Paginación básica (skip + take)
   * Saltar 5 y tomar 10 (página 2 de 10 elementos)
   * SQL: SELECT * FROM User LIMIT 10 OFFSET 5;
   */
  findUsersPage2() {
    return this.prisma.user.findMany({
      skip: 5,
      take: 10,
    });
  }

  /**
   * 5.4 Paginación con función helper
   * Calcular skip automáticamente basado en página y tamaño
   */
  findUsersByPage(page: number, pageSize: number) {
    const skip = (page - 1) * pageSize;

    return this.prisma.user.findMany({
      skip: skip,
      take: pageSize,
    });
  }

  /**
   * 5.5 Paginación con ordenamiento
   * Página 2 de usuarios ordenados por edad
   */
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

  /**
   * 5.6 Paginación con filtros
   * Solo usuarios activos, paginados
   */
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

  /**
   * 5.7 Paginación completa con metadata
   * Incluye total de páginas, total de registros, etc.
   * Aquí SÍ usamos async porque necesitamos hacer dos consultas
   */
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

  /**
   * 5.8 Paginación con filtros y metadata
   * Paginación completa con filtros aplicados
   */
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

  /**
   * 5.9 Cursor-based pagination (alternativa a offset)
   * Más eficiente para grandes datasets
   * Obtener 10 usuarios después de un ID específico
   */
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

  /**
   * 5.10 Cursor pagination completa
   * Con información del próximo cursor
   */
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

  /**
   * 5.11 Obtener rango específico
   * Por ejemplo, registros del 20 al 30
   */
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

  /**
   * 5.12 Últimos N registros
   * Útil para "últimas actualizaciones"
   */
  findLastNUsers(n: number) {
    return this.prisma.user.findMany({
      take: n,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // ==========================================
  // NIVEL 6: AGREGACIONES
  // ==========================================

  /**
   * 6.1 Contar todos los usuarios
   * SQL: SELECT COUNT(*) FROM User;
   */
  countAllUsers() {
    return this.prisma.user.count();
  }

  /**
   * 6.2 Contar con filtros
   * Contar solo usuarios activos
   * SQL: SELECT COUNT(*) FROM User WHERE isActive = true;
   */
  countActiveUsers() {
    return this.prisma.user.count({
      where: {
        isActive: true,
      },
    });
  }

  /**
   * 6.3 Contar usuarios por múltiples condiciones
   * Usuarios activos mayores de 30
   */
  countActiveUsersOlderThan30() {
    return this.prisma.user.count({
      where: {
        isActive: true,
        age: { gt: 30 },
      },
    });
  }

  /**
   * 6.4 Contar registros con valores no nulos
   * Usuarios que tienen edad definida
   */
  countUsersWithAge() {
    return this.prisma.user.count({
      where: {
        age: { not: null },
      },
    });
  }

  /**
   * 6.5 Aggregate básico - Promedio
   * Edad promedio de todos los usuarios
   * SQL: SELECT AVG(age) FROM User;
   */
  async getAverageAge() {
    const result = await this.prisma.user.aggregate({
      _avg: {
        age: true,
      },
    });
    return result._avg.age;
  }

  /**
   * 6.6 Aggregate - Suma
   * Suma de todas las edades (ejemplo académico)
   * SQL: SELECT SUM(age) FROM User;
   */
  async getSumOfAges() {
    const result = await this.prisma.user.aggregate({
      _sum: {
        age: true,
      },
    });
    return result._sum.age;
  }

  /**
   * 6.7 Aggregate - Mínimo
   * Usuario más joven
   * SQL: SELECT MIN(age) FROM User;
   */
  async getMinAge() {
    const result = await this.prisma.user.aggregate({
      _min: {
        age: true,
      },
    });
    return result._min.age;
  }

  /**
   * 6.8 Aggregate - Máximo
   * Usuario mayor
   * SQL: SELECT MAX(age) FROM User;
   */
  async getMaxAge() {
    const result = await this.prisma.user.aggregate({
      _max: {
        age: true,
      },
    });
    return result._max.age;
  }

  /**
   * 6.9 Aggregate múltiple
   * Obtener varias estadísticas a la vez
   * SQL: SELECT COUNT(*), AVG(age), MIN(age), MAX(age) FROM User;
   */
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

  /**
   * 6.10 Aggregate con filtros
   * Estadísticas solo de usuarios activos
   */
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

  /**
   * 6.11 GroupBy básico
   * Agrupar usuarios por estado activo
   * SQL: SELECT isActive, COUNT(*) FROM User GROUP BY isActive;
   */
  async getUsersByActiveStatus() {
    return this.prisma.user.groupBy({
      by: ['isActive'],
      _count: true,
    });
  }

  /**
   * 6.12 GroupBy con múltiples agregaciones
   * Contar y promediar edad por estado
   */
  async getUserStatsGroupedByActive() {
    return this.prisma.user.groupBy({
      by: ['isActive'],
      _count: true,
      _avg: {
        age: true,
      },
    });
  }

  /**
   * 6.13 GroupBy con having (filtro después de agrupar)
   * Grupos con más de 5 usuarios
   * SQL: SELECT isActive, COUNT(*) FROM User GROUP BY isActive HAVING COUNT(*) > 5;
   */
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

  /**
   * 6.14 GroupBy con where y having
   * Solo usuarios con edad definida, agrupados, con más de 2 por grupo
   */
  async getAgeGroupsFiltered() {
    return this.prisma.user.groupBy({
      by: ['isActive'],
      where: {
        age: { not: null },
      },
      _count: true,
      _avg: {
        age: true,
      },
      having: {
        isActive: {
          _count: {
            gte: 2,
          },
        },
      },
    });
  }

  /**
   * 6.15 Estadísticas completas del sistema
   * Combinar múltiples queries para un dashboard
   */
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

  /**
   * 6.16 Contar por rangos de edad (simulando GROUP BY con rangos)
   * Dividir usuarios en categorías
   */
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

  /**
   * 6.17 Aggregate con campos de fecha
   * Primer y último usuario creado
   */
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

  /**
   * 6.18 Contar usuarios creados por periodo
   * Ejemplo: últimos 7, 30 y 90 días
   */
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

  // AGREGAR AL FINAL DE practice.service.ts (después del NIVEL 6)

  // ==========================================
  // NIVEL 7: RELACIONES - INCLUDE
  // ==========================================

  /**
   * 7.1 Include básico - ONE-TO-ONE
   * Obtener usuarios con sus perfiles
   */
  findUsersWithProfile() {
    return this.prisma.user.findMany({
      include: {
        profile: true,
      },
    });
  }

  /**
   * 7.2 Include básico - ONE-TO-MANY
   * Obtener usuarios con todos sus posts
   */
  findUsersWithPosts() {
    return this.prisma.user.findMany({
      include: {
        posts: true,
      },
    });
  }

  /**
   * 7.3 Include múltiple
   * Usuario con perfil Y posts
   */
  findUsersWithProfileAndPosts() {
    return this.prisma.user.findMany({
      include: {
        profile: true,
        posts: true,
      },
    });
  }

  /**
   * 7.4 Include anidado (nested)
   * Posts con sus comentarios
   */
  findPostsWithComments() {
    return this.prisma.post.findMany({
      include: {
        comments: true,
      },
    });
  }

  /**
   * 7.5 Include anidado múltiple nivel
   * Usuario -> Posts -> Comentarios
   */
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

  /**
   * 7.6 Include con filtros en la relación
   * Usuarios con solo posts publicados
   */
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

  /**
   * 7.7 Include con ordenamiento en la relación
   * Usuario con posts ordenados por views descendente
   */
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

  /**
   * 7.8 Include con paginación en la relación
   * Usuario con solo sus últimos 3 posts
   */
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

  /**
   * 7.9 Include con múltiples filtros
   * Usuario con posts publicados, ordenados, limitados
   */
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

  /**
   * 7.10 Include en findUnique
   * Un usuario específico con todas sus relaciones
   */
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

  /**
   * 7.11 Include con relaciones many-to-many
   * Posts con sus categorías (a través de tabla intermedia)
   */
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

  /**
   * 7.12 Include many-to-many completo
   * Usuarios con sus categorías de interés
   */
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

  /**
   * 7.13 Include bidireccional
   * Post con autor y sus comentarios
   */
  findPostsWithAuthorAndComments() {
    return this.prisma.post.findMany({
      include: {
        author: true,
        comments: true,
      },
    });
  }

  /**
   * 7.14 Include profundo (3+ niveles)
   * Usuario -> Posts -> Comentarios, y Profile
   */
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

  /**
   * 7.15 Include con conteo
   * Usuario con conteo de posts (sin traer los posts)
   */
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

  // ==========================================
  // NIVEL 8: RELACIONES - SELECT
  // ==========================================

  /**
   * 8.1 Select básico con relación
   * Solo nombre y email del usuario, con su perfil completo
   */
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

  /**
   * 8.2 Select en la relación
   * Usuario con solo algunos campos del perfil
   */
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

  /**
   * 8.3 Select con relación one-to-many
   * Usuario con solo título y fecha de sus posts
   */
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

  /**
   * 8.4 Select anidado
   * Usuario -> Posts (título) -> Comentarios (content)
   */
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

  /**
   * 8.5 Select con filtros en relación
   * Usuario con solo posts publicados, mostrando campos específicos
   */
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

  /**
   * 8.6 Select con conteo y datos
   * Usuario con sus posts y el conteo total
   */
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

  /**
   * 8.7 Select en relación many-to-many
   * Post con nombres de categorías solamente
   */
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

  /**
   * 8.8 Select optimizado para lista
   * Solo datos esenciales para mostrar una lista
   */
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

  /**
   * 8.9 Select para detalle completo
   * Post individual con toda su información relacionada
   */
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

  /**
   * 8.12 Select con agregaciones
   * Usuario con estadísticas de sus posts
   */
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
      _sum: {
        viewCount: true,
      },
      _avg: {
        viewCount: true,
      },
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

  // ==========================================
  // NIVEL 9: CREAR CON RELACIONES
  // ==========================================

  /**
   * 9.1 Crear usuario con perfil (nested create)
   * Crea User y Profile en una sola operación
   */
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

  /**
   * 9.2 Crear post para usuario existente (connect)
   * Conecta el post a un usuario que ya existe
   */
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

  /**
   * 9.3 Crear usuario con posts (nested create múltiple)
   * Crear usuario y varios posts al mismo tiempo
   */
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

  /**
   * 9.4 Crear post con comentarios
   * Nested create en cadena
   */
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

  /**
   * 9.5 Crear relación many-to-many
   * Crear post y conectar a categorías existentes
   */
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

  // ==========================================
  // NIVEL 10: ACTUALIZAR CON RELACIONES
  // ==========================================

  /**
   * 10.1 Agregar perfil a usuario existente (create)
   */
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

  /**
   * 10.2 Actualizar perfil existente (update)
   */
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

  /**
   * 10.3 Upsert en relación (crear o actualizar)
   */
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

  /**
   * 10.4 Agregar comentario a post existente
   */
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

  /**
   * 10.5 Agregar categorías a post (many-to-many)
   */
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

  /**
   * 10.6 Eliminar categoría de post (disconnect)
   */
  removeCategoryFromPost(postId: number, categoryId: number) {
    return this.prisma.postCategory.deleteMany({
      where: {
        postId: postId,
        categoryId: categoryId,
      },
    });
  }

  /**
   * 10.7 Reemplazar categorías de post
   * Elimina las existentes y agrega nuevas
   */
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

  /**
   * 10.11 Incrementar viewCount (operación atómica)
   */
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
}
