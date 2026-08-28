import { IsObject, IsNotEmpty } from 'class-validator';

export class RunCommandDto {
  @IsObject()
  @IsNotEmpty()
  command: Record<string, unknown>;
}
