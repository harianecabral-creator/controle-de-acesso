import { PartialType } from '@nestjs/mapped-types';
import { CreateDiasSemanaDto } from './create-dias-semana.dto';

export class UpdateDiasSemanaDto extends PartialType(CreateDiasSemanaDto) {}
