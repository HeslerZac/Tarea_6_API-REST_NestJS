# Demo NestJS – Clientes API

Este proyecto es un backend de ejemplo con **NestJS**, aplicando la **Arquitectura por Capas**.  
Para esta tarea la "base de datos" es un simple **array en memoria**, sin TypeORM ni Docker.

## 🚀 Características

- CRUD completo de **Clientes** (`/api/clientes`).
- Separación de responsabilidades con **Controller / Service / DTOs / Entity**.
- Validación y transformación de datos (`class-validator`, `class-transformer`).
- Pipes globales para sanitizar peticiones (`ValidationPipe` con `whitelist`, `forbidNonWhitelisted`, `transform`).
- Listo para demostración en **Postman / Insomnia**.

---

## 📦 Instalación

### 1. Clonar repositorio
```bash
git clone <URL-de-tu-repo>
cd tarea_6
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Ejecutar el proyecto
```bash
npm run start:dev
```

API disponible en:  
👉 [http://localhost:3000/api/clientes](http://localhost:3000/api/clientes)

---

## 🧰 Comandos básicos usados para generar el proyecto

### 0) Prerrequisitos
- Node.js LTS recomendado.
- Nest CLI instalado globalmente:

```bash
npm i -g @nestjs/cli
nest --version
```

### 1) Crear proyecto NestJS
```bash
nest new tarea_6
cd tarea_6
```

### 2) Instalar dependencias principales
```bash
npm i class-validator class-transformer @nestjs/mapped-types
```

### 3) Generar scaffolding (módulo Clientes)
```bash
nest g module clientes
nest g controller clientes
nest g service clientes
```

---

## 🔑 Endpoints principales

### GET /api/clientes  
Obtiene todos los clientes.  

### GET /api/clientes/:id  
Obtiene un cliente por su **UUID**.  

### POST /api/clientes  
Crea un cliente.  

**Ejemplo body:**
```json
{
  "nombre": "Juan Perez",
  "email": "juan@example.com",
  "telefono": "+52 55 1234 5678",
  "direccion": "CDMX Centro"
}
```

### PATCH /api/clientes/:id  
Actualiza un cliente.  

**Ejemplo body:**
```json
{
  "direccion": "Guadalajara",
  "isActive": false
}
```

### DELETE /api/clientes/:id  
Elimina un cliente.

---

## ⚠️ Validaciones

- **Teléfono inválido** → 400 Bad Request  
  ```json
  {
    "nombre": "Ana",
    "email": "ana@example.com",
    "telefono": "abc"
  }
  ```

- **Propiedad extra no permitida** → 400 Bad Request  
  ```json
  {
    "nombre": "Luis",
    "email": "luis@example.com",
    "rol": "vip"
  }
  ```

---
