import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  buildPaginatedResult,
  PaginationQuery,
  parsePagination,
} from '../../common/pagination';
import { CreateTopicoDto } from './dto/create-topico.dto';
import { UpdateTopicoDto } from './dto/update-topico.dto';

@Injectable()
export class TopicoService {
  constructor(private prisma: PrismaService) {}

  async findAll(qs: PaginationQuery) {
    const { page, pageSize, search, skip, take } = parsePagination(qs);

    const where = {
      estado: { not: 'E' },
      OR: [
        { nome: { contains: search, mode: 'insensitive' as const } },
        { dataUser: { contains: search, mode: 'insensitive' as const } },
      ],
    };

    const [data, total] = await Promise.all([
      this.prisma.topico.findMany({ where, skip, take }),
      this.prisma.topico.count({ where }),
    ]);

    return buildPaginatedResult(data, total, page, pageSize);
  }

  async findOne(id: string) {
    const topico = await this.prisma.topico.findUnique({ where: { id } });
    if (!topico) {
      throw new NotFoundException(`Tópico id=${id} não encontrada`);
    }
    return topico;
  }

  create(dto: CreateTopicoDto) {
    return this.prisma.topico.create({
      data: {
        ...dto,
        estado: 'A',
        dt_registo: new Date(),
      },
    });
  }

  async update(id: string, dto: UpdateTopicoDto) {
    await this.findOne(id);
    return this.prisma.topico.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.topico.update({
      where: { id },
      data: { estado: 'E' },
    });
  }
}
