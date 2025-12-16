import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class PracticeService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany({}); // Cambiar user por la tabla que se quiera consultar (debe existir en schema.prisma y en la base de datos)
  }

  findOne(id: number) {
    return this.prisma.user.findUnique({ where: { id } }); // Cambiar user por la tabla que se quiera consultar (debe existir en schema.prisma y en la base de datos)
  }
}
