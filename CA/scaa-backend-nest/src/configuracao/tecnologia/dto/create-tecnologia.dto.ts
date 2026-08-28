import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateTecnologiaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nome: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(45)
  dados_utilizador: string;
}
