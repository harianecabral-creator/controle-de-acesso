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
import { MapBoxService } from './mapbox.service';
import { CreateMapBoxDto } from './dto/create-mapbox.dto';
import { UpdateMapBoxDto } from './dto/update-mapbox.dto';
import type { PaginationQuery } from '../../common/pagination';

@Controller('integracao/mapbox')
export class MapBoxController {
  constructor(private readonly service: MapBoxService) {}

  @Get()
  findAll(@Query() qs: PaginationQuery) {
    return this.service.findAll(qs);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMapBoxDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMapBoxDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
