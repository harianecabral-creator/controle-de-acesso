import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ParametrizacaoService } from './parametrizacao.service';
import { RunCommandDto } from './dto/run-command.dto';

@Controller('configuracao/parametrizacao')
export class ParametrizacaoController {
  constructor(private readonly service: ParametrizacaoService) {}

  @Get()
  listCollections() {
    return this.service.listCollections();
  }

  @Post()
  runCommand(@Body() dto: RunCommandDto) {
    return this.service.runCommand(dto.command);
  }

  @Delete(':name')
  dropCollection(@Param('name') name: string) {
    return this.service.dropCollection(name);
  }
}
