import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  buildPaginatedResult,
  PaginationQuery,
  parsePagination,
} from '../../common/pagination';
import { CreateMoedaDto } from './dto/create-moeda.dto';
import { UpdateMoedaDto } from './dto/update-moeda.dto';

@Injectable()
export class MoedaService {
  constructor(private prisma: PrismaService) {}

  async findAll(qs: PaginationQuery) {
    const { page, pageSize, search, skip, take } = parsePagination(qs);

    const where = {
      estado: { not: 'E' },
      OR: [
        { codigo: { contains: search, mode: 'insensitive' as const } },
        { desg: { contains: search, mode: 'insensitive' as const } },
        { simbolo: { contains: search, mode: 'insensitive' as const } },
      ],
    };

    const [data, total] = await Promise.all([
      this.prisma.moeda.findMany({ where, skip, take }),
      this.prisma.moeda.count({ where }),
    ]);

    return buildPaginatedResult(data, total, page, pageSize);
  }

  async findOne(id: string) {
    const item = await this.prisma.moeda.findUnique({ where: { id } });
    if (!item || item.estado === 'E') {
      throw new NotFoundException(`Moeda id=${id} não encontrada`);
    }
    return item;
  }

  private async unsetPreviousDefault(exceptId?: string) {
    const current = await this.prisma.moeda.findFirst({
      where: { flag_default: true },
    });
    if (current && current.id !== exceptId) {
      await this.prisma.moeda.update({
        where: { id: current.id },
        data: { flag_default: false },
      });
    }
  }

  async create(dto: CreateMoedaDto) {
    if (dto.flag_default) {
      await this.unsetPreviousDefault();
    }
    return this.prisma.moeda.create({
      data: { ...dto, estado: 'A', dt_registo: new Date() },
    });
  }

  async update(id: string, dto: UpdateMoedaDto) {
    await this.findOne(id);
    if (dto.flag_default) {
      await this.unsetPreviousDefault(id);
    }
    return this.prisma.moeda.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.moeda.update({
      where: { id },
      data: { estado: 'E' },
    });
  }
}
