import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateSmsDto {
  @IsString()
  @IsNotEmpty()
  accountSID: string;

  @IsString()
  @IsNotEmpty()
  authToken: string;

  @IsString()
  @IsNotEmpty()
  numberPhone: string;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
}
