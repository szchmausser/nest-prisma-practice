// src/practice/practice.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PracticeService {
  constructor(private prisma: PrismaService) { }

  // ==========================================
  // NIVEL 1: CONSULTAS BÁSICAS
  // Sinopsis: Introducción a la recuperación de datos elemental desde una única tabla.
  // Objetivos: Comprender la diferencia entre búsqueda única y múltiple; manejar resultados nulos.
  // Métodos a enfocar: findMany(), findUnique(), findFirst()
  // ==========================================

  /**
   * 1.1 Obtener todos los usuarios
   * Recupera la lista completa de registros de la tabla 'User'.
   * Útil para listados genéricos donde no se requiere segmentación inicial.
   */
  findAll() {
    return this.prisma.user.findMany();
  }

  /**
   * 1.2 Buscar por ID (findUnique)
   * Localiza un registro único utilizando un campo marcado como @unique o @id.
   * Es la forma más eficiente de recuperar un registro específico sin ambigüedades.
   */
  findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  // ==========================================
  // NIVEL 2: FILTRADO CON WHERE
  // Sinopsis: Uso de la cláusula where para segmentar resultados según criterios específicos.
  // Objetivos: Dominar operadores de comparación (igualdad, desigualad, rangos) y búsqueda de texto.
  // Métodos a enfocar: equals, gt, lt, contains, startsWith, endsWith, in
  // ==========================================

  /**
   * 2.1 Filtro simple - Usuarios activos
   * Ejemplo básico de filtrado por un campo booleano directo.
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
   * Búsqueda por un campo con restricción @unique.
   */
  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  /**
   * 2.3 Mayor que (gt)
   * Filtra registros cuyo valor en el campo es estrictamente superior al dado.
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
   * Identifica registros que carecen de valor en un campo opcional.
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

  /**
   * 2.12 Contiene texto (contains)
   * Búsqueda parcial de texto (Similar a LIKE %term% en SQL).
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

  /**
   * 2.15 Rango de edades
   * Combina gte y lte para encontrar valores dentro de un intervalo numérico.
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
   * 2.18 Estadísticas de usuario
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
  // NIVEL 3: OPERADORES LÓGICOS
  // Sinopsis: Construcción de filtros avanzados mediante la combinación de múltiples condiciones.
  // Objetivos: Implementar lógica booleana compleja (AND, OR, NOT) y anidamiento de condiciones.
  // Métodos a enfocar: AND, OR, NOT
  // ==========================================

  /**
   * 3.1 AND implícito
   * En Prisma, definir múltiples campos dentro de un objeto 'where' aplica
   * automáticamente una relación de intersección (AND).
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
   * Útil cuando se necesita repetir el mismo campo o para mayor claridad
   * en consultas extremadamente complejas.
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
   * Búsqueda por unión de conjuntos. Trae registros que cumplan cualquiera
   * de las condiciones, incluso si afectan a distintas columnas.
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
   * Excluye registros que cumplen con el criterio definido.
   * Equivalente a la cláusula NOT en SQL.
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
   * Demuestra el anidamiento profundo de lógica booleana para consultas
   * de alta especificidad.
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
  // NIVEL 4: ORDENAMIENTO
  // Sinopsis: Organización de los resultados de la consulta de forma ascendente o descendente.
  // Objetivos: Ordenar por uno o varios campos; gestionar el ordenamiento de valores nulos.
  // Métodos a enfocar: orderBy
  // ==========================================

  /**
   * 4.1 Ordenar por un campo - Ascendente
   * Organiza los registros de menor a mayor valor en el campo especificado.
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
   * Clasifica por marcas temporales de forma descendente.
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
   * Permite definir una jerarquía de ordenamiento; si hay empates en el primer
   * criterio, se utiliza el segundo.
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
   * Prisma coloca los NULL al final por defecto en orden ascendente (NULLS LAST).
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
  // NIVEL 5: PAGINACIÓN
  // Sinopsis: Segmentación de conjuntos de datos para mejorar el rendimiento y la experiencia de usuario.
  // Objetivos: Implementar paginación basada en desplazamiento (skip/take) y entender su funcionamiento.
  // Métodos a enfocar: skip, take, cursor
  // ==========================================

  /**
   * 5.1 Limitar resultados (take)
   * Restringe el número de registros devueltos por la consulta.
   * Es el equivalente a LIMIT en SQL.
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
   * Combina el salto de registros con el límite para obtener una 'ventana' específica
   * de datos (clásico enfoque de página N).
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
   * Es crucial ordenar los datos al paginar para garantizar resultados deterministas
   * entre solicitudes.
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
  // NIVEL 6: AGREGACIONES Y AGRUPACIÓN
  // Sinopsis: Obtención de información estadística y resumen de datos mediante agrupamiento.
  // Objetivos: Realizar cálculos matemáticos (SUM, AVG, COUNT) y filtrar grupos con having.
  // Métodos a enfocar: aggregate(), count(), groupBy(), having
  // ==========================================

  /**
   * 6.1 Contar todos los usuarios
   * Operación básica para obtener el volumen total de la tabla.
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
   * 6.5 Aggregate - Promedio
   * Calcula el valor medio de un campo numérico.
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
   * Ejecuta varias funciones acumuladoras en una sola petición al servidor de base de datos.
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
   * Permite descartar grupos enteros basándose en una agregación (ej: 'solo grupos con > 5 miembros').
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
  // NIVEL 7: RELACIONES E INTEGRIDAD
  // Sinopsis: Carga de modelos relacionados y gestión de vínculos entre tablas.
  // Objetivos: Dominar la carga de relaciones (1:1, 1:n, n:m) de forma plana y anidada.
  // Métodos a enfocar: include
  // ==========================================

  /**
   * 7.1 Include básico - ONE-TO-ONE
   * Carga la relación lateral con la tabla Profile. Útil para entidades de extensión.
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
   * Permite navegar profundamente por el grafo de relaciones (User -> Post -> Comment).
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
  // NIVEL 8: SELECCIÓN Y PROYECCIÓN
  // Sinopsis: Optimización de la transferencia de datos mediante la selección de campos.
  // Objetivos: Diferenciar entre include (añadir) y select (reemplazar); proyectar datos de relaciones.
  // Métodos a enfocar: select
  // ==========================================

  /**
   * 8.1 Select básico con relación
   * Demuestra cómo elegir campos específicos del modelo principal y el objeto
   * completo del modelo relacionado.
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
   * Combina la proyección de campos con la segmentación de los datos relacionados
   * (ej: solo mostrar posts que cumplan un criterio).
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
  // NIVEL 9: ESCRITURAS RELACIONADAS
  // Sinopsis: Creación y vinculación de múltiples registros en una sola transacción.
  // Objetivos: Realizar inserciones anidadas (nested create) y vincular registros existentes (connect).
  // Métodos a enfocar: create, connect, connectOrCreate
  // ==========================================

  /**
   * 9.1 Crear usuario con perfil (nested create)
   * Realiza una inserción atómica de un usuario y su perfil asociado. Si falla
   * una parte, no se crea nada (transaccionalidad integrada).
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
  // NIVEL 10: ACTUALIZACIONES RELACIONADAS
  // Sinopsis: Modificación de registros vinculados y mantenimiento de la integridad referencial.
  // Objetivos: Gestionar el ciclo de vida de las relaciones (crear, actualizar, desconectar y sincronizar).
  // Métodos a enfocar: update, upsert, connect, disconnect, deleteMany
  // ==========================================

  /**
   * 10.1 Agregar perfil a usuario existente (create)
   * Crea un nuevo perfil y lo vincula automáticamente al usuario proporcionado.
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
   * Intenta actualizar el perfil si existe, de lo contrario lo crea; garantizando
   * que la relación esté siempre presente.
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
   * 10.6 Eliminar categoría de post (disconnect/delete)
   * Rompe el vínculo entre un post y una categoría específica en una relación many-to-many.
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

  // ==========================================
  // NIVEL 11: FILTRADO POR RELACIONES (RELATIONAL FILTERS)
  // Sinopsis: Segmentación de datos basada en propiedades de sus modelos asociados.
  // Objetivos: Filtrar registros utilizando cuantificadores (some, every, none) y atravesar capas.
  // Métodos a enfocar: some, every, none, is, isNot
  // ==========================================

  /**
   * 11.1 Usuarios que tienen posts (some)
   * Filtra el modelo principal basándose en la existencia de al menos un registro relacionado.
   */
  findUsersWithAnyPost() {
    return this.prisma.user.findMany({
      where: {
        posts: {
          some: {}, // "some" = al menos uno
        },
      },
    });
  }

  /**
   * 11.2 Usuarios que NO tienen posts
   * Operador "none" para verificar ausencia de relación
   */
  findUsersWithoutPosts() {
    return this.prisma.user.findMany({
      where: {
        posts: {
          none: {}, // "none" = ninguno
        },
      },
    });
  }

  /**
   * 11.3 Usuarios con al menos un post publicado
   * Filtrar por condición en la relación
   */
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

  /**
   * 11.4 Usuarios con posts que tienen más de 200 views
   * Condición numérica en relación
   */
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

  /**
   * 11.5 Usuarios donde TODOS sus posts están publicados
   * Operador "every" - todos deben cumplir la condición
   */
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

  /**
   * 11.6 Posts que tienen comentarios
   * Filtrar posts basándose en relación anidada
   */
  findPostsHavingComments() {
    return this.prisma.post.findMany({
      where: {
        comments: {
          some: {},
        },
      },
    });
  }

  /**
   * 11.7 Posts sin comentarios
   * Útil para encontrar contenido sin engagement
   */
  findPostsWithoutCommentsList() {
    return this.prisma.post.findMany({
      where: {
        comments: {
          none: {},
        },
      },
    });
  }

  /**
   * 11.8 Usuarios con posts en categoría específica
   * Filtrar por relación many-to-many
   */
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

  /**
   * 11.9 Posts con autor activo
   * Filtrar por condición en relación inversa
   */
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

  /**
   * 11.10 Usuarios con perfil Y posts publicados
   * Múltiples condiciones en diferentes relaciones
   */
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

  /**
   * 11.11 Posts con comentarios de autor específico
   * Filtrar por campo de texto en relación
   */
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

  /**
   * 11.12 Usuarios activos con posts recientes
   * Combinar condiciones del modelo principal y relaciones
   */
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

  /**
   * 11.13 Posts con múltiples categorías
   * Filtra posts que tengan al menos N categorías asociadas
   * 
   * SOLUCIÓN CON DOS CONSULTAS:
   * 1. Usar groupBy en PostCategory para obtener IDs de posts que cumplen la condición
   * 2. Obtener los posts completos usando esos IDs
   * 
   * Cómo funciona:
   * 
   * Primera consulta - groupBy en la tabla PostCategory:
   * Agrupa por postId
   * Cuenta las categorías de cada post
   * Usa having para filtrar solo los posts con al menos minCategories
   * Retorna solo los IDs de posts que cumplen
   * 
   * Segunda consulta - findMany en la tabla Post:
   * Busca posts donde el id esté en la lista obtenida
   * Incluye todas las relaciones necesarias (categorías, conteos, etc.)
   */
  async findPostsWithMultipleCategories(minCategories: number) {
  // 1. Obtener IDs de posts que cumplen la condición
  const postIds = await this.prisma.postCategory.groupBy({
    by: ['postId'],
    _count: { categoryId: true },
    having: {
      postId: {
        _count: { gte: minCategories }
      }
    }
  }).then(results => results.map(r => r.postId));
  
  // 2. Obtener los posts completos
  return this.prisma.post.findMany({
    where: { id: { in: postIds } },
    include: {
      postCategories: {
        include: { category: true }
      }
    }
  });
}


  /**
   * 11.14 Usuarios sin perfil pero con posts
   * Combinar "is null" con "some"
   */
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

  /**
   * 11.15 Posts populares de usuarios activos con categoría
   * Query complejo con múltiples relaciones
   */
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

  /**
   * 11.16 Categorías con posts publicados
   * Filtrar desde el lado opuesto de many-to-many
   */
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

  /**
   * 11.17 Usuarios con posts pero sin comentarios
   * Negación en relación anidada
   */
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

  /**
   * 11.18 Búsqueda compleja: usuarios activos con posts populares recientes
   * Query de ejemplo para dashboard o reportes
   */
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

    // Filtrar usuarios con suficientes posts si se especifica
    const minPosts = params.minPosts;
    if (minPosts) {
      return users.filter((user) => user._count.posts >= minPosts);
    }

    return users;
  }

  // ==========================================
  // NIVEL 12: CONSULTAS AVANZADAS Y DASHBOARDS
  // Sinopsis: Orquestación de múltiples técnicas para resolver requerimientos de negocio complejos.
  // Objetivos: Combinar agregaciones, proyecciones y filtros; optimizar con Promise.all().
  // Métodos a enfocar: Promise.all(), aggregate(), select, include
  // ==========================================

  /**
   * 12.1 Búsqueda full-text en múltiples tablas
   * Buscar término en usuarios, posts y comentarios
   */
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

  /**
   * 12.2 Agregaciones con relaciones
   * Estadísticas por usuario con datos de posts
   */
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

    // Obtener estadísticas de posts para cada usuario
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

  /**
   * 12.3 Top autores por views
   * Ranking de usuarios más populares
   */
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

  /**
   * 12.4 Posts relacionados (por categorías similares)
   * Encuentra posts con categorías en común
   */
  async findRelatedPosts(postId: number, limit: number = 5) {
    // Obtener categorías del post actual
    const currentPost = await this.prisma.post.findUnique({
      where: { id: postId },
      include: {
        postCategories: {
          select: {
            categoryId: true,
          },
        },
      },
    });

    if (!currentPost) return [];

    const categoryIds = currentPost.postCategories.map((pc) => pc.categoryId);

    // Buscar posts con categorías similares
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
          select: {
            name: true,
          },
        },
        postCategories: {
          include: {
            category: true,
          },
        },
      },
      take: limit,
      orderBy: {
        viewCount: 'desc',
      },
    });
  }

  /**
   * 12.5 Activity feed (feed de actividad)
   * Obtener actividad reciente combinando diferentes modelos
   */
  async getActivityFeed(days: number = 7, limit: number = 20) {
    const date = new Date();
    date.setDate(date.getDate() - days);

    // Posts recientes
    const recentPosts = await this.prisma.post.findMany({
      where: {
        createdAt: { gte: date },
        published: true,
      },
      include: {
        author: {
          select: {
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: limit,
    });

    // Comentarios recientes
    const recentComments = await this.prisma.comment.findMany({
      where: {
        createdAt: { gte: date },
      },
      include: {
        post: {
          select: {
            title: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: limit,
    });

    // Combinar y ordenar por fecha
    const activities = [
      ...recentPosts.map((post) => ({
        type: 'post',
        date: post.createdAt,
        data: post,
      })),
      ...recentComments.map((comment) => ({
        type: 'comment',
        date: comment.createdAt,
        data: comment,
      })),
    ]
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, limit);

    return activities;
  }

  /**
   * 12.6 Dashboard de categorías
   * Estadísticas completas por categoría
   */
  async getCategoryDashboard() {
    const categories = await this.prisma.category.findMany({
      include: {
        _count: {
          select: {
            posts: true,
            users: true,
          },
        },
      },
    });

    const categoriesWithStats = await Promise.all(
      categories.map(async (category) => {
        // Contar posts publicados
        const publishedPosts = await this.prisma.postCategory.count({
          where: {
            categoryId: category.id,
            post: {
              published: true,
            },
          },
        });

        // Total de views en posts de esta categoría
        const viewStats = await this.prisma.post.aggregate({
          where: {
            postCategories: {
              some: {
                categoryId: category.id,
              },
            },
            published: true,
          },
          _sum: {
            viewCount: true,
          },
        });

        return {
          id: category.id,
          name: category.name,
          description: category.description,
          stats: {
            totalPosts: category._count.posts,
            publishedPosts: publishedPosts,
            interestedUsers: category._count.users,
            totalViews: viewStats._sum.viewCount || 0,
          },
        };
      }),
    );

    return categoriesWithStats.sort(
      (a, b) => b.stats.totalViews - a.stats.totalViews,
    );
  }

  /**
   * 12.7 Análisis de engagement
   * Métricas de interacción por post
   */
  async getEngagementAnalysis() {
    const posts = await this.prisma.post.findMany({
      where: {
        published: true,
      },
      include: {
        author: {
          select: {
            name: true,
          },
        },
        _count: {
          select: {
            comments: true,
            postCategories: true,
          },
        },
      },
    });

    return posts
      .map((post) => ({
        id: post.id,
        title: post.title,
        author: post.author.name,
        views: post.viewCount,
        comments: post._count.comments,
        categories: post._count.postCategories,
        engagementRate:
          post.viewCount > 0
            ? ((post._count.comments / post.viewCount) * 100).toFixed(2)
            : '0.00',
        daysOld: Math.floor(
          (Date.now() - post.createdAt.getTime()) / (1000 * 60 * 60 * 24),
        ),
      }))
      .sort(
        (a, b) => parseFloat(b.engagementRate) - parseFloat(a.engagementRate),
      );
  }

  /**
   * 12.8 Usuarios similares (por categorías en común)
   * Encuentra usuarios con intereses similares
   */
  async findSimilarUsers(userId: number, limit: number = 5) {
    // Obtener categorías del usuario
    const userCategories = await this.prisma.userCategory.findMany({
      where: { userId },
      select: { categoryId: true },
    });

    const categoryIds = userCategories.map((uc) => uc.categoryId);

    if (categoryIds.length === 0) return [];

    // Buscar usuarios con categorías similares
    const similarUsers = await this.prisma.user.findMany({
      where: {
        AND: [
          { id: { not: userId } },
          {
            categories: {
              some: {
                categoryId: { in: categoryIds },
              },
            },
          },
        ],
      },
      include: {
        categories: {
          include: {
            category: true,
          },
        },
        _count: {
          select: {
            posts: true,
          },
        },
      },
      take: limit * 2, // Traer más para poder ordenar
    });

    // Calcular score de similitud
    const usersWithScore = similarUsers.map((user) => {
      const userCategoryIds = user.categories.map((c) => c.categoryId);
      const commonCategories = categoryIds.filter((id) =>
        userCategoryIds.includes(id),
      );

      return {
        ...user,
        similarityScore: commonCategories.length,
      };
    });

    // Ordenar por score y limitar
    return usersWithScore
      .sort((a, b) => b.similarityScore - a.similarityScore)
      .slice(0, limit);
  }

  /**
   * 12.9 Reporte completo de usuario
   * Toda la información relevante de un usuario
   */
  async getUserReport(userId: number) {
    const [user, postStats, commentsMade] = await Promise.all([
      // Datos básicos del usuario
      this.prisma.user.findUnique({
        where: { id: userId },
        include: {
          profile: true,
          _count: {
            select: {
              posts: true,
              categories: true,
            },
          },
        },
      }),

      // Estadísticas de posts
      this.prisma.post.aggregate({
        where: { authorId: userId },
        _count: true,
        _sum: { viewCount: true },
        _avg: { viewCount: true },
      }),

      // Comentarios en posts del usuario
      this.prisma.comment.count({
        where: {
          post: {
            authorId: userId,
          },
        },
      }),
    ]);

    if (!user) return null;

    // Posts más populares
    const topPosts = await this.prisma.post.findMany({
      where: { authorId: userId, published: true },
      orderBy: { viewCount: 'desc' },
      take: 5,
      include: {
        _count: {
          select: { comments: true },
        },
      },
    });

    // Categorías favoritas
    const categories = await this.prisma.category.findMany({
      where: {
        users: {
          some: {
            userId: userId,
          },
        },
      },
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        profile: user.profile,
        isActive: user.isActive,
        memberSince: user.createdAt,
      },
      statistics: {
        totalPosts: postStats._count,
        publishedPosts: await this.prisma.post.count({
          where: { authorId: userId, published: true },
        }),
        totalViews: postStats._sum.viewCount || 0,
        avgViews: postStats._avg.viewCount || 0,
        totalComments: commentsMade,
        categories: user._count.categories,
      },
      topPosts,
      categories,
    };
  }

  /**
   * 12.10 Posts trending (tendencia)
   * Posts con más actividad reciente
   */
  async getTrendingPosts(days: number = 7, limit: number = 10) {
    const date = new Date();
    date.setDate(date.getDate() - days);

    const posts = await this.prisma.post.findMany({
      where: {
        published: true,
        createdAt: { gte: date },
      },
      include: {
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
    });

    // Calcular score de trending (views + comments * 5)
    const postsWithScore = posts.map((post) => ({
      ...post,
      trendingScore: post.viewCount + post._count.comments * 5,
    }));

    return postsWithScore
      .sort((a, b) => b.trendingScore - a.trendingScore)
      .slice(0, limit);
  }

  // ==========================================
  // NIVEL 13: RELACIONES RECURSIVAS - BÁSICAS
  // ==========================================

  /**
   * 13.1 Obtener todas las cuentas
   * Sin jerarquía, lista plana
   */
  findAllAccounts() {
    return this.prisma.account.findMany({
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 13.2 Obtener cuentas raíz (nivel 1)
   * Cuentas que NO tienen padre (parentId = null)
   */
  findRootAccounts() {
    return this.prisma.account.findMany({
      where: {
        parentId: null, // Cuentas sin padre
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 13.3 Obtener una cuenta con sus hijos directos
   * Solo un nivel de profundidad
   */
  findAccountWithChildren(accountId: number) {
    return this.prisma.account.findUnique({
      where: { id: accountId },
      include: {
        children: {
          orderBy: {
            code: 'asc',
          },
        },
      },
    });
  }

  /**
   * 13.4 Obtener una cuenta con su padre
   * Relación hacia arriba
   */
  findAccountWithParent(accountId: number) {
    return this.prisma.account.findUnique({
      where: { id: accountId },
      include: {
        parent: true,
      },
    });
  }

  /**
   * 13.5 Obtener una cuenta con padre E hijos
   * Navegación bidireccional
   */
  findAccountWithParentAndChildren(accountId: number) {
    return this.prisma.account.findUnique({
      where: { id: accountId },
      include: {
        parent: true,
        children: {
          orderBy: {
            code: 'asc',
          },
        },
      },
    });
  }

  /**
   * 13.6 Obtener cuentas por nivel
   * Filtrar por profundidad en la jerarquía
   */
  findAccountsByLevel(level: number) {
    return this.prisma.account.findMany({
      where: {
        level: level,
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 13.7 Obtener cuentas por tipo
   * Filtrar por tipo contable (ASSET, LIABILITY, etc.)
   */
  findAccountsByType(type: string) {
    return this.prisma.account.findMany({
      where: {
        type: type as any,
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 13.8 Obtener árbol de 2 niveles
   * Raíz con hijos directos
   */
  findAccountTreeTwoLevels() {
    return this.prisma.account.findMany({
      where: {
        parentId: null,
      },
      include: {
        children: {
          orderBy: {
            code: 'asc',
          },
        },
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 13.9 Obtener árbol de 3 niveles
   * Raíz → Hijos → Nietos
   */
  findAccountTreeThreeLevels() {
    return this.prisma.account.findMany({
      where: {
        parentId: null,
      },
      include: {
        children: {
          include: {
            children: {
              orderBy: {
                code: 'asc',
              },
            },
          },
          orderBy: {
            code: 'asc',
          },
        },
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 13.10 Obtener árbol completo (5 niveles)
   * Toda la jerarquía anidada
   */
  findAccountTreeComplete() {
    return this.prisma.account.findMany({
      where: {
        parentId: null,
      },
      include: {
        children: {
          include: {
            children: {
              include: {
                children: {
                  include: {
                    children: {
                      orderBy: { code: 'asc' },
                    },
                  },
                  orderBy: { code: 'asc' },
                },
              },
              orderBy: { code: 'asc' },
            },
          },
          orderBy: { code: 'asc' },
        },
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 13.11 Contar hijos directos de una cuenta
   */
  async countDirectChildren(accountId: number) {
    return this.prisma.account.count({
      where: {
        parentId: accountId,
      },
    });
  }

  /**
   * 13.12 Verificar si una cuenta tiene hijos
   */
  async accountHasChildren(accountId: number) {
    const count = await this.prisma.account.count({
      where: {
        parentId: accountId,
      },
    });
    return count > 0;
  }

  /**
   * 13.13 Obtener cuentas hoja (sin hijos)
   * Cuentas del nivel más profundo
   */
  findLeafAccounts() {
    return this.prisma.account.findMany({
      where: {
        children: {
          none: {}, // Sin hijos
        },
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 13.14 Obtener cuentas no-hoja (con hijos)
   * Cuentas que tienen subcuentas
   */
  findNonLeafAccounts() {
    return this.prisma.account.findMany({
      where: {
        children: {
          some: {}, // Con al menos un hijo
        },
      },
      include: {
        _count: {
          select: {
            children: true,
          },
        },
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 13.15 Buscar cuenta por código
   */
  findAccountByCode(code: string) {
    return this.prisma.account.findUnique({
      where: { code },
      include: {
        parent: true,
        children: true,
      },
    });
  }

  // ==========================================
  // NIVEL 14: RELACIONES RECURSIVAS - AVANZADAS
  // ==========================================

  /**
   * 14.1 Obtener ruta completa de una cuenta (breadcrumb)
   * Navegar desde la cuenta hasta la raíz
   */
  async getAccountPath(accountId: number) {
    const path: any[] = [];
    let currentAccount = await this.prisma.account.findUnique({
      where: { id: accountId },
      include: { parent: true },
    });

    if (!currentAccount) return null;

    // Construir path desde la cuenta actual hasta la raíz
    while (currentAccount) {
      path.unshift({
        id: currentAccount.id,
        code: currentAccount.code,
        name: currentAccount.name,
        level: currentAccount.level,
      });

      if (currentAccount.parent) {
        currentAccount = await this.prisma.account.findUnique({
          where: { id: currentAccount.parent.id },
          include: { parent: true },
        });
      } else {
        currentAccount = null;
      }
    }

    return path;
  }

  /**
   * 14.2 Obtener todos los descendientes de una cuenta
   * Recursión completa hacia abajo
   */
  async getAllDescendants(accountId: number) {
    const descendants: any[] = [];

    const getChildren = async (parentId: number) => {
      const children = await this.prisma.account.findMany({
        where: { parentId },
      });

      for (const child of children) {
        descendants.push(child);
        await getChildren(child.id); // Recursión
      }
    };

    await getChildren(accountId);
    return descendants;
  }

  /**
   * 14.3 Obtener todos los ancestros de una cuenta
   * Recursión completa hacia arriba
   */
  async getAllAncestors(accountId: number) {
    const ancestors: any[] = [];
    let currentAccount = await this.prisma.account.findUnique({
      where: { id: accountId },
      include: { parent: true },
    });

    while (currentAccount?.parent) {
      ancestors.push(currentAccount.parent);
      currentAccount = await this.prisma.account.findUnique({
        where: { id: currentAccount.parent.id },
        include: { parent: true },
      });
    }

    return ancestors;
  }

  /**
   * 14.4 Calcular balance consolidado (suma de todos los descendientes)
   * Útil para obtener totales de categorías principales
   */
  async getConsolidatedBalance(accountId: number) {
    const account = await this.prisma.account.findUnique({
      where: { id: accountId },
    });

    if (!account) return null;

    const descendants = await this.getAllDescendants(accountId);

    const totalBalance = descendants.reduce(
      (sum, desc) => sum + Number(desc?.balance || 0),
      Number(account.balance),
    );

    return {
      account: {
        id: account.id,
        code: account.code,
        name: account.name,
      },
      ownBalance: Number(account.balance),
      descendantsBalance: totalBalance - Number(account.balance),
      consolidatedBalance: totalBalance,
      descendantsCount: descendants.length,
    };
  }

  /**
   * 14.5 Obtener árbol jerarquizado con profundidad máxima
   * Construir árbol con límite de niveles
   */
  async getAccountTreeWithMaxDepth(maxDepth: number) {
    const buildTree = async (parentId: number | null, currentDepth: number) => {
      if (currentDepth > maxDepth) return [];

      const accounts = await this.prisma.account.findMany({
        where: { parentId },
        orderBy: { code: 'asc' },
      });

      return Promise.all(
        accounts.map(async (account) => ({
          ...account,
          children: await buildTree(account.id, currentDepth + 1),
        })),
      );
    };

    return buildTree(null, 1);
  }

  /**
   * 14.6 Mover una cuenta a nuevo padre (reparenting)
   * Cambiar la ubicación en la jerarquía
   */
  async moveAccountToNewParent(accountId: number, newParentId: number | null) {
    // Validar que no se mueva a sí misma o a sus descendientes
    if (newParentId) {
      const descendants = await this.getAllDescendants(accountId);
      const descendantIds = descendants.map((d) => d.id);

      if (descendantIds.includes(newParentId)) {
        throw new Error(
          'No se puede mover una cuenta a sus propios descendientes',
        );
      }
    }

    // Calcular nuevo nivel
    let newLevel = 1;
    if (newParentId) {
      const newParent = await this.prisma.account.findUnique({
        where: { id: newParentId },
      });
      if (newParent) {
        newLevel = newParent.level + 1;
      }
    }

    // Actualizar la cuenta
    return this.prisma.account.update({
      where: { id: accountId },
      data: {
        parentId: newParentId,
        level: newLevel,
      },
      include: {
        parent: true,
        children: true,
      },
    });
  }

  /**
   * 14.7 Obtener profundidad máxima del árbol
   */
  async getMaxTreeDepth() {
    const result = await this.prisma.account.aggregate({
      _max: {
        level: true,
      },
    });
    return result._max.level || 1;
  }

  /**
   * 14.8 Obtener estadísticas por nivel
   */
  async getStatsByLevel() {
    return this.prisma.account.groupBy({
      by: ['level'],
      _count: true,
      _sum: {
        balance: true,
      },
      orderBy: {
        level: 'asc',
      },
    });
  }

  /**
   * 14.9 Buscar cuentas en subárbol
   * Buscar dentro de una rama específica
   */
  async searchInSubtree(rootAccountId: number, searchTerm: string) {
    const descendants = await this.getAllDescendants(rootAccountId);
    const descendantIds: number[] = descendants.map((d) => d.id);
    descendantIds.push(rootAccountId);

    return this.prisma.account.findMany({
      where: {
        AND: [
          { id: { in: descendantIds } },
          {
            OR: [
              { name: { contains: searchTerm } },
              { code: { contains: searchTerm } },
            ],
          },
        ],
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 14.10 Clonar subárbol (duplicar estructura)
   * Crear copia de una rama completa
   */
  async cloneSubtree(accountId: number, newParentId: number | null) {
    const source = await this.prisma.account.findUnique({
      where: { id: accountId },
    });

    if (!source) throw new Error('Cuenta fuente no encontrada');

    const cloneRecursive = async (
      sourceId: number,
      newParent: number | null,
    ) => {
      const src = await this.prisma.account.findUnique({
        where: { id: sourceId },
        include: { children: true },
      });

      if (!src) throw new Error('Cuenta fuente no encontrada');

      // Crear copia
      const clone = await this.prisma.account.create({
        data: {
          code: `${src.code}_COPY`,
          name: `${src.name} (Copia)`,
          description: src.description,
          type: src.type,
          balance: src.balance,
          level: src.level,
          parentId: newParent,
          isActive: src.isActive,
        },
      });

      // Clonar hijos recursivamente
      for (const child of src.children) {
        await cloneRecursive(child.id, clone.id);
      }

      return clone;
    };

    return cloneRecursive(accountId, newParentId);
  }

  /**
   * 14.11 Obtener hermanos de una cuenta
   * Cuentas al mismo nivel con el mismo padre
   */
  async getAccountSiblings(accountId: number) {
    const account = await this.prisma.account.findUnique({
      where: { id: accountId },
    });

    if (!account) return [];

    return this.prisma.account.findMany({
      where: {
        AND: [
          { parentId: account.parentId },
          { id: { not: accountId } }, // Excluir la cuenta misma
        ],
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 14.12 Validar integridad del árbol
   * Verificar que no haya ciclos o inconsistencias
   */
  async validateTreeIntegrity() {
    const errors: any[] = [];

    // 1. Verificar que ninguna cuenta sea su propio ancestro (ciclos)
    const allAccounts = await this.prisma.account.findMany();

    for (const account of allAccounts) {
      if (account.parentId) {
        const ancestors = await this.getAllAncestors(account.id);
        const ancestorIds: number[] = ancestors.map((a) => a.id);

        if (ancestorIds.includes(account.id)) {
          errors.push({
            accountId: account.id,
            code: account.code,
            error: 'Ciclo detectado: la cuenta es su propio ancestro',
          });
        }
      }
    }

    // 2. Verificar niveles consistentes
    for (const account of allAccounts) {
      if (account.parentId) {
        const parent = await this.prisma.account.findUnique({
          where: { id: account.parentId },
        });

        if (parent && account.level !== parent.level + 1) {
          errors.push({
            accountId: account.id,
            code: account.code,
            error: `Nivel inconsistente. Esperado: ${parent.level + 1}, Actual: ${account.level}`,
          });
        }
      } else {
        // Cuenta raíz debe tener nivel 1
        if (account.level !== 1) {
          errors.push({
            accountId: account.id,
            code: account.code,
            error: `Cuenta raíz debe tener nivel 1. Actual: ${account.level}`,
          });
        }
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * 14.13 Obtener reporte de balance jerárquico
   * Balance sheet organizado por jerarquía
   */
  async getHierarchicalBalanceReport() {
    const buildReport = async (parentId: number | null, indent: number = 0) => {
      const accounts = await this.prisma.account.findMany({
        where: { parentId },
        orderBy: { code: 'asc' },
      });

      const report: any[] = [];

      for (const account of accounts) {
        const consolidated = await this.getConsolidatedBalance(account.id);

        if (consolidated) {
          report.push({
            indent,
            code: account.code,
            name: account.name,
            type: account.type,
            ownBalance: Number(account.balance),
            consolidatedBalance: consolidated.consolidatedBalance,
            hasChildren: await this.accountHasChildren(account.id),
          });
        }

        // Recursión para hijos
        const childrenReport = await buildReport(account.id, indent + 1);
        report.push(...childrenReport);
      }

      return report;
    };

    return buildReport(null);
  }

  /**
   * 14.14 Obtener cuenta más profunda (máximo nivel)
   */
  async getDeepestAccounts() {
    const maxDepth = await this.getMaxTreeDepth();

    if (!maxDepth) return [];

    return this.prisma.account.findMany({
      where: {
        level: maxDepth,
      },
      include: {
        parent: true,
      },
      orderBy: {
        code: 'asc',
      },
    });
  }

  /**
   * 14.15 Comparar dos ramas del árbol
   * Útil para análisis comparativos
   */
  async compareBranches(accountId1: number, accountId2: number) {
    const [branch1, branch2] = await Promise.all([
      this.getAllDescendants(accountId1),
      this.getAllDescendants(accountId2),
    ]);

    const account1 = await this.prisma.account.findUnique({
      where: { id: accountId1 },
    });
    const account2 = await this.prisma.account.findUnique({
      where: { id: accountId2 },
    });

    const balance1 = await this.getConsolidatedBalance(accountId1);
    const balance2 = await this.getConsolidatedBalance(accountId2);

    return {
      branch1: {
        account: account1,
        descendantsCount: branch1.length,
        consolidatedBalance: balance1?.consolidatedBalance || 0,
      },
      branch2: {
        account: account2,
        descendantsCount: branch2.length,
        consolidatedBalance: balance2?.consolidatedBalance || 0,
      },
      comparison: {
        descendantsDiff: branch1.length - branch2.length,
        balanceDiff:
          (balance1?.consolidatedBalance || 0) - (balance2?.consolidatedBalance || 0),
      },
    };
  }
}
