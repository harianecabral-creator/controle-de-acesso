import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { TopicoModule } from './configuracao/topico/topico.module';
import { DiasSemanaModule } from './configuracao/dias-semana/dias-semana.module';
import { DocumentoTpModule } from './configuracao/documento-tp/documento-tp.module';
import { MoedaModule } from './configuracao/moeda/moeda.module';
import { TecnologiaModule } from './configuracao/tecnologia/tecnologia.module';
import { ParametrizacaoModule } from './configuracao/parametrizacao/parametrizacao.module';
import { MailModule } from './integracao/mail/mail.module';
import { MapBoxModule } from './integracao/mapbox/mapbox.module';
import { MqttModule } from './integracao/mqtt/mqtt.module';
import { SmsModule } from './integracao/sms/sms.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    TopicoModule,
    DiasSemanaModule,
    DocumentoTpModule,
    MoedaModule,
    TecnologiaModule,
    ParametrizacaoModule,
    MailModule,
    MapBoxModule,
    MqttModule,
    SmsModule,
  ],
})
export class AppModule {}
