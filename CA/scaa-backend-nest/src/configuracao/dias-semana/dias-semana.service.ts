import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  buildPaginatedResult,
  PaginationQuery,
  parsePagination,
} from '../../common/pagination';
import { CreateDiasSemanaDto } from './dto/create-dias-semana.dto';
import { UpdateDiasSemanaDto } from './dto/update-dias-semana.dto';

@Injectable()
export class DiasSemanaService {
  constructor(private prisma: PrismaService) {}

  async findAll(qs: PaginationQuery) {
    const { page, pageSize, search, skip, take } = parsePagination(qs);

    const where = {
      estado: { not: 'E' },
      OR: [
        { codigo: { contains: search, mode: 'insensitive' as const } },
        { desig: { contains: search, mode: 'insensitive' as const } },
      ],
    };

    const [data, total] = await Promise.all([
      this.prisma.diasSemana.findMany({ where, skip, take }),
      this.prisma.diasSemana.count({ where }),
    ]);

    return buildPaginatedResult(data, total, page, pageSize);
  }

  async findOne(id: string) {
    const item = await this.prisma.diasSemana.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException(`Dia de semana id=${id} não encontrado`);
    }
    return item;
  }

  create(dto: CreateDiasSemanaDto) {
    return this.prisma.diasSemana.create({ data: { ...dto, estado: 'A' } });
  }

  async update(id: string, dto: UpdateDiasSemanaDto) {
    await this.findOne(id);
    return this.prisma.diasSemana.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.diasSemana.delete({ where: { id } });
  }
}
