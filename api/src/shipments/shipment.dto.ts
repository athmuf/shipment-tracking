import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateShipmentDto {
  @IsString() @IsNotEmpty() @MaxLength(100)
  sender: string;

  @IsString() @IsNotEmpty() @MaxLength(100)
  receiver: string;

  @IsString() @IsNotEmpty() @MaxLength(100)
  origin: string;

  @IsString() @IsNotEmpty() @MaxLength(100)
  destination: string;

  @IsString() @IsNotEmpty() @MaxLength(100)
  cargo_type: string;
}

export class UpdateShipmentDto extends PartialType(CreateShipmentDto) {}