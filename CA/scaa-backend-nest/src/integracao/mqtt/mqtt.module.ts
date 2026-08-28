import { Module } from '@nestjs/common';
import { MqttController } from './mqtt.controller';
import { MqttService } from './mqtt.service';
import { DispositivoMqttController } from './dispositivo-mqtt.controller';
import { MqttClientService } from './mqtt-client.service';

@Module({
  controllers: [MqttController, DispositivoMqttController],
  providers: [MqttService, MqttClientService],
})
export class MqttModule {}
