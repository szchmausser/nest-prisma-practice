import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { PracticeModule } from './practice/practice.module';

@Module({
  imports: [PracticeModule],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
