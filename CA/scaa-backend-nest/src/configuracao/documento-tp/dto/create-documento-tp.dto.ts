import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateDocumentoTpDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nome: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(350)
  descricao: string;
}
