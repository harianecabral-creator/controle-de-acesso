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
import { SmsService } from './sms.service';
import { CreateSmsDto } from './dto/create-sms.dto';
import { UpdateSmsDto } from './dto/update-sms.dto';
import { TestSmsDto } from './dto/test-sms.dto';
import type { PaginationQuery } from '../../common/pagination';

@Controller('integracao/sendSMS')
export class SmsController {
  constructor(private readonly service: SmsService) {}

  @Get()
  findAll(@Query() qs: PaginationQuery) {
    return this.service.findAll(qs);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateSmsDto) {
    return this.service.create(dto);
  }

  @Post('test')
  test(@Body() dto: TestSmsDto) {
    return this.service.test(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSmsDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
