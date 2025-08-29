// src/clientes/clientes.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Cliente } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { IClientesService } from './clientes.service.interface';

@Injectable()
export class ClientesService implements IClientesService {
  private clientes: Cliente[] = [];

  findAll(): Cliente[] {
    return this.clientes;
  }

  findOne(id: string): Cliente {
    const cliente = this.clientes.find(c => c.id === id);
    if (!cliente) throw new NotFoundException(`Cliente ${id} no encontrado`);
    return cliente;
  }

  create(dto: CreateClienteDto): Cliente {
    const nuevo: Cliente = {
      id: randomUUID(),
      nombre: dto.nombre,
      email: dto.email,
      telefono: dto.telefono,
      direccion: dto.direccion,
      isActive: true,
      createdAt: new Date(),
    };
    this.clientes.push(nuevo);
    return nuevo;
  }

  update(id: string, dto: UpdateClienteDto): Cliente {
    const existente = this.findOne(id); // lanza 404 si no existe
    const actualizado: Cliente = { ...existente, ...dto };
    const idx = this.clientes.findIndex(c => c.id === id);
    this.clientes[idx] = actualizado;
    return actualizado;
  }

  remove(id: string): void {
    this.findOne(id); // valida existencia
    this.clientes = this.clientes.filter(c => c.id !== id);
  }
}
