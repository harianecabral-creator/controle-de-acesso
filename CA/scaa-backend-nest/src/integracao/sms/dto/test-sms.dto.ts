import { IsNotEmpty, IsString } from 'class-validator';

export class TestSmsDto {
  @IsString()
  @IsNotEmpty()
  accountSID: string;

  @IsString()
  @IsNotEmpty()
  authToken: string;

  @IsString()
  @IsNotEmpty()
  numberPhone: string;

  @IsString()
  @IsNotEmpty()
  message: string;

  @IsString()
  @IsNotEmpty()
  destNumber: string;
}
