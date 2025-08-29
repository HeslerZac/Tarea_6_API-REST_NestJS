// src/clientes/clientes.controller.ts
import {
  Controller, Get, Post, Patch, Delete,
  Param, Body, ParseUUIDPipe
} from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { ClienteResponseDto } from './dto/cliente-response.dto';

@Controller('clientes') // /api/clientes gracias al prefix en main.ts
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Get()
  findAll(): ClienteResponseDto[] {
    return this.clientesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string): ClienteResponseDto {
    return this.clientesService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateClienteDto): ClienteResponseDto {
    return this.clientesService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateClienteDto,
  ): ClienteResponseDto {
    return this.clientesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    this.clientesService.remove(id);
    return { message: `Cliente ${id} eliminado` };
  }
}
