import { PartialType } from '@nestjs/mapped-types';
import { CreateMapBoxDto } from './create-mapbox.dto';

export class UpdateMapBoxDto extends PartialType(CreateMapBoxDto) {}
