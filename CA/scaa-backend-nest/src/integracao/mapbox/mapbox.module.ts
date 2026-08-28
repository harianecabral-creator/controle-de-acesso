import { Module } from '@nestjs/common';
import { MapBoxController } from './mapbox.controller';
import { MapBoxService } from './mapbox.service';

@Module({
  controllers: [MapBoxController],
  providers: [MapBoxService],
})
export class MapBoxModule {}
