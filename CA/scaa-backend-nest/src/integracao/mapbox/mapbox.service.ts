import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  buildPaginatedResult,
  PaginationQuery,
  parsePagination,
} from '../../common/pagination';
import { CreateMapBoxDto } from './dto/create-mapbox.dto';
import { UpdateMapBoxDto } from './dto/update-mapbox.dto';

@Injectable()
export class MapBoxService {
  constructor(private prisma: PrismaService) {}

  async findAll(qs: PaginationQuery) {
    const { page, pageSize, skip, take } = parsePagination(qs);

    const [data, total] = await Promise.all([
      this.prisma.mapBox.findMany({ skip, take }),
      this.prisma.mapBox.count(),
    ]);

    return buildPaginatedResult(data, total, page, pageSize);
  }

  async findOne(id: string) {
    const item = await this.prisma.mapBox.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException(
        `Configuração MapBox id=${id} não encontrada`,
      );
    }
    return item;
  }

  create(dto: CreateMapBoxDto) {
    return this.prisma.mapBox.create({
      data: { ...dto, active: dto.active ?? true },
    });
  }

  async update(id: string, dto: UpdateMapBoxDto) {
    await this.findOne(id);
    return this.prisma.mapBox.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.mapBox.delete({ where: { id } });
  }
}
