import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { DocumentoTpService } from './documento-tp.service';
import { CreateDocumentoTpDto } from './dto/create-documento-tp.dto';
import { UpdateDocumentoTpDto } from './dto/update-documento-tp.dto';
import type { PaginationQuery } from '../../common/pagination';

@Controller('configuracao/documento_tp')
export class DocumentoTpController {
  constructor(private readonly service: DocumentoTpService) {}

  @Get()
  findAll(@Query() qs: PaginationQuery) {
    return this.service.findAll(qs);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateDocumentoTpDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateDocumentoTpDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
