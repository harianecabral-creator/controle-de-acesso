import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateMoedaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(45)
  codigo: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  desg: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(5)
  simbolo: string;

  @IsOptional()
  @IsBoolean()
  flag_default?: boolean;
}
