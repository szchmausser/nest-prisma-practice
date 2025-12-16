// src/prisma.service.ts

import 'dotenv/config';
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
// Asegúrate de que esta importación apunte al lugar correcto si no es la ruta estándar
import { PrismaClient } from 'generated/prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });

    // 1. Llamada a super con el adaptador y la configuración de logging
    super({
      adapter,
      log: [
        {
          emit: 'event',
          level: 'query', // Capturar el SQL generado
        },
        {
          emit: 'stdout',
          level: 'warn',
        },
        {
          emit: 'stdout',
          level: 'error',
        },
      ],
    });
  }

  // 2. Implementar OnModuleInit para escuchar el evento 'query'
  async onModuleInit() {
    // Conectar a la base de datos (PrismaClient hace esto automáticamente, pero podemos forzar la conexión)
    await this.$connect();

    // Escuchar el evento 'query' para imprimir el SQL
    (this as any).$on('query', (event: any) => {
      console.log('--------------------');
      console.log('🔗 SQL (SQLite) generado:', event.query);
      console.log('📋 Parámetros:', event.params);
      console.log('⏱️ Duración (ms):', event.duration);
      console.log('--------------------');
    });
  }

  // 3. Implementar OnModuleDestroy para cerrar la conexión (opcional, pero buena práctica)
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
