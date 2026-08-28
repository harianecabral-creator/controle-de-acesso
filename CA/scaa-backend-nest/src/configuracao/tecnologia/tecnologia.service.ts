import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  buildPaginatedResult,
  PaginationQuery,
  parsePagination,
} from '../../common/pagination';
import { CreateTecnologiaDto } from './dto/create-tecnologia.dto';
import { UpdateTecnologiaDto } from './dto/update-tecnologia.dto';

@Injectable()
export class TecnologiaService {
  constructor(private prisma: PrismaService) {}

  async findAll(qs: PaginationQuery) {
    const { page, pageSize, search, skip, take } = parsePagination(qs);

    const where = {
      estado: { not: 'E' },
      nome: { contains: search, mode: 'insensitive' as const },
    };

    const [data, total] = await Promise.all([
      this.prisma.tecnologia.findMany({ where, skip, take }),
      this.prisma.tecnologia.count({ where }),
    ]);

    return buildPaginatedResult(data, total, page, pageSize);
  }

  async findOne(id: string) {
    const item = await this.prisma.tecnologia.findUnique({ where: { id } });
    if (!item || item.estado === 'E') {
      throw new NotFoundException(`Tecnologia id=${id} não encontrada`);
    }
    return item;
  }

  create(dto: CreateTecnologiaDto) {
    return this.prisma.tecnologia.create({
      data: { ...dto, estado: 'A', dt_registo: new Date() },
    });
  }

  async update(id: string, dto: UpdateTecnologiaDto) {
    await this.findOne(id);
    return this.prisma.tecnologia.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.tecnologia.update({
      where: { id },
      data: { estado: 'E' },
    });
  }
}
