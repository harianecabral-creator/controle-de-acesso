import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateMqttDto {
  @IsString()
  @IsNotEmpty()
  host_mqtt: string;

  @IsInt()
  port_mqtt: number;

  @IsString()
  @IsNotEmpty()
  host_socket: string;

  @IsInt()
  port_socket: number;

  @IsString()
  @IsNotEmpty()
  client_id: string;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsOptional()
  @IsBoolean()
  safe?: boolean;

  @IsOptional()
  @IsBoolean()
  active?: boolean;

  @IsOptional()
  @IsBoolean()
  default?: boolean;
}
