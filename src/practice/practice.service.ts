// src/practice/practice.service.ts
import { Injectable } from '@nestjs/common';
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
}
