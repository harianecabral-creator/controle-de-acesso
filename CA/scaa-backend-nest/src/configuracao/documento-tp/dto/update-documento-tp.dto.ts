import { PartialType } from '@nestjs/mapped-types';
import { CreateDocumentoTpDto } from './create-documento-tp.dto';

export class UpdateDocumentoTpDto extends PartialType(CreateDocumentoTpDto) {}
