import { Module } from '@nestjs/common';
import { TecnologiaController } from './tecnologia.controller';
import { TecnologiaService } from './tecnologia.service';

@Module({
  controllers: [TecnologiaController],
  providers: [TecnologiaService],
})
export class TecnologiaModule {}
