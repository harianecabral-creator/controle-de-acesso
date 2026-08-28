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
import { DiasSemanaService } from './dias-semana.service';
import { CreateDiasSemanaDto } from './dto/create-dias-semana.dto';
import { UpdateDiasSemanaDto } from './dto/update-dias-semana.dto';
import type { PaginationQuery } from '../../common/pagination';

@Controller('configuracao/dias_semanas')
export class DiasSemanaController {
  constructor(private readonly service: DiasSemanaService) {}

  @Get()
  findAll(@Query() qs: PaginationQuery) {
    return this.service.findAll(qs);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateDiasSemanaDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateDiasSemanaDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
