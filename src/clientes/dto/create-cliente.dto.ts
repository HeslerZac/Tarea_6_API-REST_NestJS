// src/clientes/dto/create-cliente.dto.ts
import { IsEmail, IsOptional, IsString, MinLength, Matches } from 'class-validator';

export class CreateClienteDto {
  @IsString()
  @MinLength(3)
  nombre: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  @Matches(/^[0-9+\-\s()]{7,20}$/, { message: 'telefono inválido' })
  telefono?: string;

  @IsOptional()
  @IsString()
  @MinLength(5)
  direccion?: string;
}
