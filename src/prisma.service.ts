import 'dotenv/config'; /////////// AGREGAR ESTO QUE NO APARECE EN LA GUIA OFICIAL Y ES PARA QUE NESTJS PUEDA LEER VARIABLES DE ENTORNO ///////////
import { Injectable } from '@nestjs/common';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from 'generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });
    super({ adapter });
  }
}
