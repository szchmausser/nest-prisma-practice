import { Module } from '@nestjs/common';
import { PracticeController } from './practice.controller';
import { PracticeService } from './practice.service';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [PracticeController],
  providers: [PracticeService, PrismaService],
})
export class PracticeModule {}
