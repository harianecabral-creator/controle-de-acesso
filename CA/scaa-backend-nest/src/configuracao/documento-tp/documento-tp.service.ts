import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  buildPaginatedResult,
  PaginationQuery,
  parsePagination,
} from '../../common/pagination';
import { CreateDocumentoTpDto } from './dto/create-documento-tp.dto';
import { UpdateDocumentoTpDto } from './dto/update-documento-tp.dto';

@Injectable()
export class DocumentoTpService {
  constructor(private prisma: PrismaService) {}

  async findAll(qs: PaginationQuery) {
    const { page, pageSize, search, skip, take } = parsePagination(qs);

    const where = {
      estado: { not: 'E' },
      OR: [
        { nome: { contains: search, mode: 'insensitive' as const } },
        { descricao: { contains: search, mode: 'insensitive' as const } },
      ],
    };

    const [data, total] = await Promise.all([
      this.prisma.documentoTp.findMany({ where, skip, take }),
      this.prisma.documentoTp.count({ where }),
    ]);

    return buildPaginatedResult(data, total, page, pageSize);
  }

  async findOne(id: string) {
    const item = await this.prisma.documentoTp.findUnique({ where: { id } });
    if (!item || item.estado === 'E') {
      throw new NotFoundException(`Tipo de documento id=${id} não encontrado`);
    }
    return item;
  }

  create(dto: CreateDocumentoTpDto) {
    return this.prisma.documentoTp.create({ data: { ...dto, estado: 'A' } });
  }

  async update(id: string, dto: UpdateDocumentoTpDto) {
    await this.findOne(id);
    return this.prisma.documentoTp.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.documentoTp.update({
      where: { id },
      data: { estado: 'E' },
    });
  }
}
