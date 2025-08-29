// src/clientes/dto/cliente-response.dto.ts
// Útil si quieres controlar lo que devuelves al cliente
export class ClienteResponseDto {
  id: string;
  nombre: string;
  email: string;
  telefono?: string;
  direccion?: string;
  isActive: boolean;
  createdAt: Date;
}
