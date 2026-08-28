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
import { MqttService } from './mqtt.service';
import { CreateMqttDto } from './dto/create-mqtt.dto';
import { UpdateMqttDto } from './dto/update-mqtt.dto';
import type { PaginationQuery } from '../../common/pagination';

@Controller('integracao/mqtt')
export class MqttController {
  constructor(private readonly service: MqttService) {}

  @Get()
  findAll(@Query() qs: PaginationQuery) {
    return this.service.findAll(qs);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMqttDto) {
    return this.service.create(dto);
  }

  @Post('test/:type')
  test(@Param('type') type: 'mqtt' | 'ws', @Body() dto: CreateMqttDto) {
    return this.service.testConnection(dto, type);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMqttDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
