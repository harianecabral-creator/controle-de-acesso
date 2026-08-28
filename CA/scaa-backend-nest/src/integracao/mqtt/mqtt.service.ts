import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as mqtt from 'async-mqtt';
import { PrismaService } from '../../prisma/prisma.service';
import {
  buildPaginatedResult,
  PaginationQuery,
  parsePagination,
} from '../../common/pagination';
import { CreateMqttDto } from './dto/create-mqtt.dto';
import { UpdateMqttDto } from './dto/update-mqtt.dto';

type TestData = Pick<
  CreateMqttDto,
  | 'host_mqtt'
  | 'port_mqtt'
  | 'host_socket'
  | 'port_socket'
  | 'username'
  | 'password'
  | 'client_id'
>;

@Injectable()
export class MqttService {
  constructor(private prisma: PrismaService) {}

  async findAll(qs: PaginationQuery) {
    const { page, pageSize, search, skip, take } = parsePagination(qs);

    const where = {
      OR: [
        { host_mqtt: { contains: search, mode: 'insensitive' as const } },
        { host_socket: { contains: search, mode: 'insensitive' as const } },
        { client_id: { contains: search, mode: 'insensitive' as const } },
      ],
    };

    const [data, total] = await Promise.all([
      this.prisma.serverMqtt.findMany({ where, skip, take }),
      this.prisma.serverMqtt.count({ where }),
    ]);

    return buildPaginatedResult(data, total, page, pageSize);
  }

  async findOne(id: string) {
    const item = await this.prisma.serverMqtt.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException(`Servidor MQTT id=${id} não encontrado`);
    }
    return item;
  }

  async testConnection(data: TestData, type: 'mqtt' | 'ws' = 'mqtt') {
    try {
      const client =
        type === 'mqtt'
          ? await mqtt.connectAsync({
              host: data.host_mqtt,
              port: data.port_mqtt,
              username: data.username,
              password: data.password,
              connectTimeout: 8000,
              keepalive: 0,
              clientId: data.client_id,
            })
          : await mqtt.connectAsync({
              servers: [
                {
                  host: data.host_socket,
                  port: data.port_socket,
                  protocol: 'ws',
                },
              ],
              username: data.username,
              password: data.password,
              connectTimeout: 8000,
              keepalive: 0,
              clientId: data.client_id,
            });

      const connected = client.connected;
      if (connected) void client.end();
      return connected;
    } catch {
      return false;
    }
  }

  private async unsetPreviousDefault(exceptId?: string) {
    const current = await this.prisma.serverMqtt.findFirst({
      where: { default: true },
    });
    if (current && current.id !== exceptId) {
      await this.prisma.serverMqtt.update({
        where: { id: current.id },
        data: { default: false },
      });
    }
  }

  async create(dto: CreateMqttDto) {
    const [mqttOk, wsOk] = await Promise.all([
      this.testConnection(dto, 'mqtt'),
      this.testConnection(dto, 'ws'),
    ]);
    if (!mqttOk || !wsOk) {
      throw new BadRequestException('Teste de conexão falhou');
    }

    if (dto.default) {
      await this.unsetPreviousDefault();
    }

    return this.prisma.serverMqtt.create({ data: dto });
  }

  async update(id: string, dto: UpdateMqttDto) {
    const current = await this.findOne(id);
    const merged = { ...current, ...dto };

    const [mqttOk, wsOk] = await Promise.all([
      this.testConnection(merged, 'mqtt'),
      this.testConnection(merged, 'ws'),
    ]);
    if (!mqttOk || !wsOk) {
      throw new BadRequestException('Teste de conexão falhou');
    }

    if (dto.default) {
      await this.unsetPreviousDefault(id);
    }

    return this.prisma.serverMqtt.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.serverMqtt.delete({ where: { id } });
  }
}
