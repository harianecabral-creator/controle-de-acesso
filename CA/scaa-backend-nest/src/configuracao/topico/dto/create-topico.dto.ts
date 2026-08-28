import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateTopicoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  nome: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  dataUser: string;
}
