import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

interface ListCollectionsResult {
  cursor: { firstBatch: Array<{ name: string; type: string }> };
}

@Injectable()
export class ParametrizacaoService {
  constructor(private prisma: PrismaService) {}

  async listCollections() {
    const result = (await this.prisma.$runCommandRaw({
      listCollections: 1,
      nameOnly: true,
    })) as unknown as ListCollectionsResult;

    return result.cursor.firstBatch.map((c) => ({ name: c.name }));
  }

  runCommand(command: Record<string, unknown>) {
    return this.prisma.$runCommandRaw(command as Prisma.InputJsonObject);
  }

  dropCollection(name: string) {
    return this.prisma.$runCommandRaw({ drop: name });
  }
}
