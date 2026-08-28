import { Body, Controller, Param, Post } from '@nestjs/common';
import { IsIn } from 'class-validator';
import { MqttClientService } from './mqtt-client.service';

class ComandoDto {
  @IsIn(['abrir', 'fechar'])
  acao: 'abrir' | 'fechar';
}

@Controller('integracao/mqtt/dispositivos')
export class DispositivoMqttController {
  constructor(private readonly mqttClient: MqttClientService) {}

  @Post(':deviceId/comando')
  async enviarComando(
    @Param('deviceId') deviceId: string,
    @Body() dto: ComandoDto,
  ) {
    await this.mqttClient.enviarComando(deviceId, dto.acao);
    return { ok: true };
  }
}
