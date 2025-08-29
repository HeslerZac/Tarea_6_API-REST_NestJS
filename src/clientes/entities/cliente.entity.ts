// src/clientes/entities/cliente.entity.ts
export class Cliente {
  id: string;            // UUID
  nombre: string;
  email: string;
  telefono?: string;
  direccion?: string;
  isActive: boolean;
  createdAt: Date;
}
