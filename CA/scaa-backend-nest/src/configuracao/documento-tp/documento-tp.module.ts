import { Module } from '@nestjs/common';
import { DocumentoTpController } from './documento-tp.controller';
import { DocumentoTpService } from './documento-tp.service';

@Module({
  controllers: [DocumentoTpController],
  providers: [DocumentoTpService],
})
export class DocumentoTpModule {}
