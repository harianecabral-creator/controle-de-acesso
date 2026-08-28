import { Module } from '@nestjs/common';
import { DiasSemanaController } from './dias-semana.controller';
import { DiasSemanaService } from './dias-semana.service';

@Module({
  controllers: [DiasSemanaController],
  providers: [DiasSemanaService],
})
export class DiasSemanaModule {}
