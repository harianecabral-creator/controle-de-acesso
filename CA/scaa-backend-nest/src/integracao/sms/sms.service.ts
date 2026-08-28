import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Twilio } from 'twilio';
import { PrismaService } from '../../prisma/prisma.service';
import {
  buildPaginatedResult,
  PaginationQuery,
  parsePagination,
} from '../../common/pagination';
import { CreateSmsDto } from './dto/create-sms.dto';
import { UpdateSmsDto } from './dto/update-sms.dto';
import { TestSmsDto } from './dto/test-sms.dto';

@Injectable()
export class SmsService {
  constructor(private prisma: PrismaService) {}

  async findAll(qs: PaginationQuery) {
    const { page, pageSize, skip, take } = parsePagination(qs);

    const [data, total] = await Promise.all([
      this.prisma.serverSm.findMany({ skip, take }),
      this.prisma.serverSm.count(),
    ]);

    return buildPaginatedResult(data, total, page, pageSize);
  }

  async findOne(id: string) {
    const item = await this.prisma.serverSm.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException(`Servidor de SMS id=${id} não encontrado`);
    }
    return item;
  }

  create(dto: CreateSmsDto) {
    return this.prisma.serverSm.create({
      data: { ...dto, active: dto.active ?? true },
    });
  }

  async update(id: string, dto: UpdateSmsDto) {
    await this.findOne(id);
    return this.prisma.serverSm.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.serverSm.delete({ where: { id } });
  }

  async test(dto: TestSmsDto) {
    const client = new Twilio(dto.accountSID, dto.authToken);

    try {
      const message = await client.messages.create({
        body: dto.message,
        to: dto.destNumber,
        from: dto.numberPhone,
      });
      return { message: `Mensagem enviada para ${message.to}` };
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Falha ao enviar SMS';
      throw new BadRequestException(message);
    }
  }
}
