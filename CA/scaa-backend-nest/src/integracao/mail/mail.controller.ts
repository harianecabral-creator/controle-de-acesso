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
import { MailService } from './mail.service';
import { CreateMailDto } from './dto/create-mail.dto';
import { UpdateMailDto } from './dto/update-mail.dto';
import type { PaginationQuery } from '../../common/pagination';

@Controller('integracao/email')
export class MailController {
  constructor(private readonly service: MailService) {}

  @Get()
  findAll(@Query() qs: PaginationQuery) {
    return this.service.findAll(qs);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMailDto) {
    return this.service.create(dto);
  }

  @Post('test')
  test(@Body() dto: CreateMailDto) {
    return this.service.testServer(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMailDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
