import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class PracticeService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany({}); // Cambiar user por la tabla que se quiera consultar (debe existir en schema.prisma y en la base de datos)
  }
}
