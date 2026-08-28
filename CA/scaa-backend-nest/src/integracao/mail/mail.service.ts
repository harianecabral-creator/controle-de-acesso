import { Injectable, NotFoundException } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { PrismaService } from '../../prisma/prisma.service';
import {
  buildPaginatedResult,
  PaginationQuery,
  parsePagination,
} from '../../common/pagination';
import { CreateMailDto } from './dto/create-mail.dto';
import { UpdateMailDto } from './dto/update-mail.dto';

@Injectable()
export class MailService {
  constructor(private prisma: PrismaService) {}

  async findAll(qs: PaginationQuery) {
    const { page, pageSize, skip, take } = parsePagination(qs);

    const where = { estado: { not: 'E' } };

    const [data, total] = await Promise.all([
      this.prisma.mail.findMany({ where, skip, take }),
      this.prisma.mail.count({ where }),
    ]);

    return buildPaginatedResult(data, total, page, pageSize);
  }

  async findOne(id: string) {
    const item = await this.prisma.mail.findUnique({ where: { id } });
    if (!item || item.estado === 'E') {
      throw new NotFoundException(`Servidor de email id=${id} não encontrado`);
    }
    return item;
  }

  async testServer(dto: CreateMailDto) {
    const transporter = nodemailer.createTransport({
      host: dto.host.trim(),
      port: Number(dto.port),
      secure: dto.secure,
      auth: { user: dto.username.trim(), pass: dto.password.trim() },
    });

    await transporter.sendMail({
      from: '"SCAA" <scaa.dev@gmail.com>',
      to: 'scaa.dev@gmail.com',
      subject: 'Teste de servidor de email',
      text: 'Teste',
      html: '<b>Teste</b>',
    });

    return true;
  }

  async create(dto: CreateMailDto) {
    await this.testServer(dto);
    return this.prisma.mail.create({ data: { ...dto, estado: 'A' } });
  }

  async update(id: string, dto: UpdateMailDto) {
    await this.findOne(id);
    if (dto.host && dto.port && dto.username && dto.password) {
      await this.testServer(dto as CreateMailDto);
    }
    return this.prisma.mail.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.mail.update({
      where: { id },
      data: { estado: 'E' },
    });
  }
}
