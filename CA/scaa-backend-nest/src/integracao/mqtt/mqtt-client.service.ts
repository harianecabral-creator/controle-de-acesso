import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as mqtt from 'async-mqtt';

export const ESP32_LEITURA_TOPIC = 'scaa/esp32/+/leitura';
export const ESP32_STATUS_TOPIC = 'scaa/esp32/+/status';

function comandoTopic(deviceId: string) {
  return `scaa/esp32/${deviceId}/comando`;
}

@Injectable()
export class MqttClientService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(MqttClientService.name);
  private client: mqtt.AsyncMqttClient | null = null;

  constructor(private config: ConfigService) {}

  async onModuleInit() {
    const host = this.config.getOrThrow<string>('MQTT_HOST');
    const port = this.config.get<number>('MQTT_PORT', 8883);
    const username = this.config.getOrThrow<string>('MQTT_USER');
    const password = this.config.getOrThrow<string>('MQTT_PASSWORD');

    this.client = await mqtt.connectAsync({
      host,
      port,
      protocol: 'mqtts',
      username,
      password,
      clientId: `scaa-backend-${Math.random().toString(16).slice(2, 10)}`,
      reconnectPeriod: 5000,
      connectTimeout: 10000,
    });

    this.client.on('reconnect', () =>
      this.logger.warn('Reconectando ao broker MQTT...'),
    );
    this.client.on('error', (err) =>
      this.logger.error(`Erro na conexão MQTT: ${err.message}`),
    );
    this.client.on('message', (topic, payload) =>
      this.handleMessage(topic, payload),
    );

    await this.client.subscribe(ESP32_LEITURA_TOPIC, { qos: 1 });
    await this.client.subscribe(ESP32_STATUS_TOPIC, { qos: 1 });

    this.logger.log(
      `Conectado ao broker MQTT (${host}:${port}), inscrito em ${ESP32_LEITURA_TOPIC} e ${ESP32_STATUS_TOPIC}`,
    );
  }

  async onModuleDestroy() {
    await this.client?.end();
  }

  private handleMessage(topic: string, payload: Buffer) {
    let data: unknown;
    try {
      data = JSON.parse(payload.toString());
    } catch {
      this.logger.warn(`Mensagem não-JSON em ${topic}: ${payload.toString()}`);
      return;
    }

    this.logger.log(`[${topic}] ${JSON.stringify(data)}`);
    // TODO: quando existir modelo de cartão/dispositivo, validar aqui e
    // publicar a resposta em scaa/esp32/{deviceId}/comando.
  }

  async enviarComando(deviceId: string, acao: 'abrir' | 'fechar') {
    if (!this.client) {
      throw new Error('Cliente MQTT ainda não conectado');
    }
    const topic = comandoTopic(deviceId);
    await this.client.publish(topic, JSON.stringify({ acao }), { qos: 1 });
    this.logger.log(`Comando publicado em ${topic}: ${acao}`);
  }
}
