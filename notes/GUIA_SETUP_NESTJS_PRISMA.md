# Guía de Configuración: NestJS + Prisma + SQLite

## 📋 Descripción del Proyecto

Esta guía te llevará paso a paso en la configuración de un proyecto de práctica con **NestJS** y **Prisma ORM**, utilizando **SQLite** como base de datos. El objetivo es crear un entorno preparado para practicar consultas SQL, modificar esquemas de base de datos, agregar relaciones entre tablas y realizar consultas avanzadas con Prisma.

Al finalizar esta guía, tendrás:
- ✅ Un proyecto NestJS configurado y funcionando
- ✅ Prisma ORM integrado con SQLite
- ✅ Una tabla `User` con datos de ejemplo
- ✅ Endpoints REST básicos para consultar datos
- ✅ Un entorno listo para expandir con más tablas y relaciones

---

## 🎯 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:
- **Node.js** (versión 18 o superior)
- **npm** (viene con Node.js)
- **Git** (para control de versiones)
- Un editor de código (recomendado: VS Code)

---

## 📚 Tabla de Contenidos

1. [Instalación de NestJS CLI](#1-instalación-de-nestjs-cli)
2. [Creación del Proyecto Base](#2-creación-del-proyecto-base)
3. [Limpieza de Archivos Innecesarios](#3-limpieza-de-archivos-innecesarios)
4. [Instalación y Configuración de Prisma](#4-instalación-y-configuración-de-prisma)
5. [Creación del Servicio de Prisma](#5-creación-del-servicio-de-prisma)
6. [Generación del Módulo Practice](#6-generación-del-módulo-practice)
7. [Configuración del Módulo Practice](#7-configuración-del-módulo-practice)
8. [Definición del Modelo User](#8-definición-del-modelo-user)
9. [Carga de Datos de Ejemplo](#9-carga-de-datos-de-ejemplo)
10. [Implementación de Métodos de Consulta](#10-implementación-de-métodos-de-consulta)
11. [Próximos Pasos](#11-próximos-pasos)

---

## 1. Instalación de NestJS CLI

### 🎯 Objetivo
Instalar la herramienta de línea de comandos de NestJS globalmente para poder crear y gestionar proyectos.

### 📝 Pasos

```bash
npm i -g @nestjs/cli
```

> **Nota:** Si ya tienes instalado NestJS CLI, puedes omitir este paso. Verifica con `nest --version`.

### ✅ Verificación
Ejecuta `nest --version` para confirmar que la instalación fue exitosa.

---

## 2. Creación del Proyecto Base

### 🎯 Objetivo
Crear un nuevo proyecto NestJS con la estructura básica y verificar que funciona correctamente.

### 📝 Pasos

```bash
# Crear el proyecto
nest new nest-prisma-practice

# Navegar al directorio del proyecto
cd nest-prisma-practice

# Iniciar el servidor de desarrollo
npm run start:dev
```

### 🔍 ¿Qué sucede aquí?
- `nest new` crea un proyecto con la estructura estándar de NestJS
- El CLI te preguntará qué gestor de paquetes usar (npm, yarn, pnpm)
- Se instalarán todas las dependencias necesarias automáticamente
- `npm run start:dev` inicia el servidor en modo desarrollo con hot-reload

### ✅ Verificación
Abre tu navegador en `http://localhost:3000` y deberías ver el mensaje "Hello World!".

### 📦 Commit Inicial

```bash
git add .
git commit -m "Initial commit"
git log --oneline
```

---

## 3. Limpieza de Archivos Innecesarios

### 🎯 Objetivo
Eliminar archivos de ejemplo que no utilizaremos y simplificar la estructura del proyecto.

### 📝 Pasos

#### 3.1. Eliminar archivos
Elimina los siguientes archivos:
- `src/app.controller.spec.ts`
- `src/app.controller.ts`
- `src/app.service.ts`

#### 3.2. Limpiar `app.module.ts`
Modifica el archivo `src/app.module.ts` para que quede así:

```typescript
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [],
  providers: [],
})
export class AppModule {}
```

### 🔍 ¿Por qué hacemos esto?
Eliminamos los archivos de ejemplo porque vamos a crear nuestra propia estructura. Esto nos da un proyecto limpio y minimalista para empezar.

### 📦 Commit

```bash
git add .
git commit -m "Eliminar archivos que no usaremos y limpiar app.module.ts"
git log --oneline
```

---

## 4. Instalación y Configuración de Prisma

### 🎯 Objetivo
Instalar Prisma ORM y configurarlo para trabajar con SQLite como base de datos.

### 📝 Pasos

#### 4.1. Instalar dependencias

```bash
# Dependencias de producción
npm install @prisma/client better-sqlite3 @prisma/adapter-better-sqlite3

# Dependencias de desarrollo
npm install -D prisma dotenv
```

### 🔍 ¿Qué instalamos?
- **@prisma/client**: Cliente de Prisma para realizar consultas
- **better-sqlite3**: Driver de SQLite para Node.js
- **@prisma/adapter-better-sqlite3**: Adaptador para conectar Prisma con SQLite
- **prisma**: CLI de Prisma para migraciones y generación de código
- **dotenv**: Para manejar variables de entorno

#### 4.2. Inicializar Prisma

```bash
npx prisma init --datasource-provider sqlite
```

### 🔍 ¿Qué sucede aquí?
Este comando crea:
- Un directorio `prisma/` con el archivo `schema.prisma`
- Un archivo `.env` con la variable `DATABASE_URL`

#### 4.3. Configurar el generador de Prisma

Abre `prisma/schema.prisma` y modifica la sección `generator` para que quede así:

```prisma
generator client {
  provider     = "prisma-client"
  output       = "../generated/prisma"
  moduleFormat = "cjs"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}
```

### 🔍 ¿Por qué estas configuraciones?
- **output**: Genera el cliente de Prisma en un directorio personalizado
- **moduleFormat = "cjs"**: Necesario para compatibilidad con NestJS ([Documentación oficial](https://docs.nestjs.com/recipes/prisma#configure-the-module-format))

#### 4.4. Crear la base de datos inicial

```bash
npx prisma migrate dev --name init_database
```

### 🔍 ¿Qué hace este comando?
Aunque aún no tenemos tablas definidas, este comando:
- Crea el archivo `dev.db` (nuestra base de datos SQLite)
- Genera el directorio `prisma/migrations/`
- Prepara el entorno para futuras migraciones

#### 4.5. Generar el cliente de Prisma

```bash
npx prisma generate
```

### 🔍 ¿Qué genera?
Este comando crea el directorio `generated/prisma/` con todo el código TypeScript necesario para interactuar con la base de datos de forma type-safe.

### 📦 Commit

```bash
git add .
git commit -m "Instalar dependencias y configurar prisma - crear servicio de prisma"
git log --oneline
```

---

## 5. Creación del Servicio de Prisma

### 🎯 Objetivo
Crear un servicio de NestJS que proporcione la conexión con la base de datos a través de Prisma.

### 📝 Pasos

#### 5.1. Generar el servicio

```bash
nest g service prisma --no-spec --flat
```

### 🔍 ¿Qué significan estos flags?
- **--no-spec**: No genera archivo de pruebas
- **--flat**: Crea el archivo en `src/` sin crear un subdirectorio

#### 5.2. Implementar el servicio

El comando anterior crea `src/prisma.service.ts` con contenido básico. Reemplázalo con:

```typescript
import 'dotenv/config';
import { Injectable } from '@nestjs/common';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from 'generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const adapter = new PrismaBetterSqlite3({
      url: process.env.DATABASE_URL,
    });
    super({ adapter });
  }
}
```

### 🔍 ¿Qué hace este servicio?
- **Extiende PrismaClient**: Hereda todas las funcionalidades de Prisma
- **Usa el adaptador de SQLite**: Configura la conexión específica para SQLite
- **Lee variables de entorno**: Obtiene la URL de la base de datos desde `.env`
- **import 'dotenv/config'**: Importante para que NestJS pueda leer las variables de entorno (no aparece en la documentación oficial pero es necesario)

### 📚 Referencia
Basado en: [NestJS - Prisma Recipe](https://docs.nestjs.com/recipes/prisma#use-prisma-client-in-your-nestjs-services)

---

## 6. Generación del Módulo Practice

### 🎯 Objetivo
Crear un módulo completo (módulo, controlador y servicio) para practicar consultas con Prisma.

### 📝 Pasos

```bash
# Generar módulo
nest g module practice

# Generar controlador (sin archivo de pruebas)
nest g controller practice --no-spec

# Generar servicio (sin archivo de pruebas)
nest g service practice --no-spec
```

### 🔍 ¿Qué se crea?
- `src/practice/practice.module.ts`: Módulo que agrupa el controlador y servicio
- `src/practice/practice.controller.ts`: Controlador para manejar las rutas HTTP
- `src/practice/practice.service.ts`: Servicio con la lógica de negocio

### ✅ Verificación
El CLI automáticamente:
- Registra el módulo en `app.module.ts`
- Conecta el controlador y servicio en el módulo

### 📦 Commit

```bash
git add .
git commit -m "Generar modulo, controlador y servicio para practice"
git log --oneline
```

---

## 7. Configuración del Módulo Practice

### 🎯 Objetivo
Integrar el servicio de Prisma en el módulo Practice para poder realizar consultas a la base de datos.

### 📝 Pasos

#### 7.1. Configurar el módulo

Modifica `src/practice/practice.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { PracticeController } from './practice.controller';
import { PracticeService } from './practice.service';

@Module({
  controllers: [PracticeController],
  providers: [PracticeService, PrismaService],
})
export class PracticeModule {}
```

### 🔍 ¿Por qué agregamos PrismaService?
Al incluir `PrismaService` en el array de `providers`, lo hacemos disponible para inyección de dependencias en cualquier componente de este módulo.

#### 7.2. Configurar el controlador

Modifica `src/practice/practice.controller.ts`:

```typescript
import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { PracticeService } from './practice.service';

@Controller('practice')
export class PracticeController {
  constructor(private readonly practiceService: PracticeService) {}

  @Get()
  findAll() {
    return this.practiceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.practiceService.findOne(id);
  }
}
```

### 🔍 ¿Qué hace este controlador?
- **@Controller('practice')**: Define la ruta base `/practice`
- **@Get()**: Endpoint para obtener todos los registros → `GET /practice`
- **@Get(':id')**: Endpoint para obtener un registro por ID → `GET /practice/:id`
- **ParseIntPipe**: Valida y convierte el parámetro `id` a número

#### 7.3. Configurar el servicio

Modifica `src/practice/practice.service.ts`:

```typescript
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class PracticeService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany({});
  }

  findOne(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }
}
```

### 🔍 ¿Qué hace este servicio?
- **Inyecta PrismaService**: Recibe la instancia de Prisma en el constructor
- **findAll()**: Usa `prisma.user.findMany()` para obtener todos los usuarios
- **findOne(id)**: Usa `prisma.user.findUnique()` para obtener un usuario específico

> **Nota:** Estos métodos usan la tabla `user` que definiremos en el siguiente paso.

---

## 8. Definición del Modelo User

### 🎯 Objetivo
Crear el esquema de la tabla `User` en Prisma y generar la migración correspondiente.

### 📝 Pasos

#### 8.1. Definir el modelo

Agrega el siguiente modelo en `prisma/schema.prisma`:

```prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  age       Int?
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### 🔍 ¿Qué significa cada campo?
- **id**: Identificador único, autoincremental
- **email**: Email único (no puede repetirse)
- **name**: Nombre opcional (puede ser null)
- **age**: Edad opcional
- **isActive**: Estado activo/inactivo (por defecto true)
- **createdAt**: Fecha de creación (se asigna automáticamente)
- **updatedAt**: Fecha de última actualización (se actualiza automáticamente)

#### 8.2. Crear la migración

```bash
npx prisma migrate dev --name creada_tabla_user
```

### 🔍 ¿Qué hace este comando?
1. Genera el SQL necesario para crear la tabla
2. Aplica la migración a la base de datos `dev.db`
3. Regenera el cliente de Prisma con los nuevos tipos TypeScript
4. Crea un archivo de migración en `prisma/migrations/`

### ✅ Verificación
Deberías ver un mensaje confirmando que la migración se aplicó correctamente.

### 📦 Commit

```bash
git add .
git commit -m "Modificado el modulo, controlador y servicio para practice con integracion de prisma y un modelo User"
git log --oneline
```

---

## 9. Carga de Datos de Ejemplo

### 🎯 Objetivo
Crear un script SQL con datos de prueba variados para practicar diferentes tipos de consultas.

### 📝 Pasos

#### 9.1. Crear el archivo SQL

Crea el archivo `prisma/sample_data.sql` con el siguiente contenido:

```sql
-- ========================================== 
-- DATOS DE EJEMPLO PARA PRISMA COURSE
-- Esquema: User (Compatible con SQLite)
-- ==========================================

-- Limpiar datos existentes (opcional)
DELETE FROM User;
DELETE FROM sqlite_sequence WHERE name='User';

-- Insertar usuarios de ejemplo
INSERT INTO User (email, name, age, isActive, createdAt, updatedAt) VALUES
-- Usuarios activos con diferentes edades
('juan.perez@email.com', 'Juan Pérez', 28, 1, datetime('now', '-30 days'), datetime('now', '-5 days')),
('maria.gonzalez@email.com', 'María González', 34, 1, datetime('now', '-25 days'), datetime('now', '-2 days')),
('carlos.rodriguez@email.com', 'Carlos Rodríguez', 42, 1, datetime('now', '-20 days'), datetime('now', '-1 day')),
('ana.martinez@email.com', 'Ana Martínez', 25, 1, datetime('now', '-18 days'), datetime('now')),
('luis.garcia@email.com', 'Luis García', 31, 1, datetime('now', '-15 days'), datetime('now')),

-- Usuarios inactivos
('pedro.sanchez@email.com', 'Pedro Sánchez', 45, 0, datetime('now', '-60 days'), datetime('now', '-30 days')),
('laura.lopez@email.com', 'Laura López', 29, 0, datetime('now', '-50 days'), datetime('now', '-25 days')),
('miguel.fernandez@email.com', 'Miguel Fernández', 38, 0, datetime('now', '-40 days'), datetime('now', '-20 days')),

-- Usuarios sin nombre (name es nullable)
('usuario1@email.com', NULL, 22, 1, datetime('now', '-10 days'), datetime('now')),
('usuario2@email.com', NULL, 27, 1, datetime('now', '-8 days'), datetime('now')),

-- Usuarios sin edad (age es nullable)
('sofia.ruiz@email.com', 'Sofía Ruiz', NULL, 1, datetime('now', '-12 days'), datetime('now')),
('diego.torres@email.com', 'Diego Torres', NULL, 1, datetime('now', '-9 days'), datetime('now')),

-- Usuarios jóvenes (menores de 25)
('joven1@email.com', 'Roberto Jiménez', 18, 1, datetime('now', '-7 days'), datetime('now')),
('joven2@email.com', 'Carmen Morales', 21, 1, datetime('now', '-6 days'), datetime('now')),
('joven3@email.com', 'Pablo Navarro', 23, 1, datetime('now', '-5 days'), datetime('now')),

-- Usuarios mayores (más de 40)
('senior1@email.com', 'Fernando Díaz', 52, 1, datetime('now', '-45 days'), datetime('now')),
('senior2@email.com', 'Isabel Castro', 48, 1, datetime('now', '-35 days'), datetime('now')),
('senior3@email.com', 'Antonio Vargas', 55, 0, datetime('now', '-70 days'), datetime('now', '-40 days')),

-- Usuarios con edades específicas para rangos
('rango1@email.com', 'Elena Ortiz', 30, 1, datetime('now', '-4 days'), datetime('now')),
('rango2@email.com', 'Javier Rubio', 35, 1, datetime('now', '-3 days'), datetime('now')),
('rango3@email.com', 'Patricia Molina', 40, 1, datetime('now', '-2 days'), datetime('now')),

-- Usuarios recientes (creados recientemente)
('nuevo1@email.com', 'David Serrano', 26, 1, datetime('now', '-1 day'), datetime('now')),
('nuevo2@email.com', 'Lucía Blanco', 33, 1, datetime('now', '-12 hours'), datetime('now')),
('nuevo3@email.com', 'Raúl Suárez', 37, 1, datetime('now', '-6 hours'), datetime('now')),

-- Usuarios para probar búsquedas por nombre
('admin@email.com', 'Administrador Sistema', 35, 1, datetime('now', '-90 days'), datetime('now')),
('test@email.com', 'Usuario Test', 25, 1, datetime('now', '-1 day'), datetime('now')),
('demo@email.com', 'Usuario Demo', 30, 1, datetime('now', '-2 days'), datetime('now'));

-- Verificar inserción
SELECT COUNT(*) as total_users FROM User;
SELECT COUNT(*) as active_users FROM User WHERE isActive = 1;
SELECT COUNT(*) as inactive_users FROM User WHERE isActive = 0;

-- Ver algunos ejemplos
SELECT id, email, name, age, isActive, date(createdAt) as created_date 
FROM User 
ORDER BY createdAt DESC 
LIMIT 10;
```

### 🔍 ¿Qué tipos de datos incluye?
Este script proporciona una variedad de casos para practicar:
- ✅ Usuarios activos e inactivos
- ✅ Usuarios con y sin nombre (campos nullable)
- ✅ Usuarios con y sin edad
- ✅ Diferentes rangos de edad (jóvenes, adultos, mayores)
- ✅ Usuarios creados en diferentes fechas
- ✅ Usuarios con nombres específicos para búsquedas

#### 9.2. Cargar los datos

Ejecuta el script SQL:

```bash
# En Windows con SQLite instalado
sqlite3 dev.db < prisma/sample_data.sql

# O usando el CLI de Prisma Studio
npx prisma studio
# Luego ejecuta el SQL manualmente desde la interfaz
```

> **Alternativa:** Puedes copiar el contenido del archivo y ejecutarlo directamente en cualquier cliente SQLite.

### ✅ Verificación
Ejecuta `npx prisma studio` y verifica que la tabla `User` contiene 27 registros.

### 📦 Commit

```bash
git add .
git commit -m "Creado prisma/sample_data.sql para cargar datos de prueba en la tabla User de la base de datos sqlite"
git log --oneline
```

---

## 10. Implementación de Métodos de Consulta

### 🎯 Objetivo
Verificar que los endpoints funcionan correctamente y están listos para practicar consultas.

### 📝 Pasos

#### 10.1. Iniciar el servidor

```bash
npm run start:dev
```

#### 10.2. Probar los endpoints

**Obtener todos los usuarios:**
```bash
# En tu navegador o con curl
http://localhost:3000/practice

# Con curl
curl http://localhost:3000/practice
```

**Obtener un usuario específico:**
```bash
# En tu navegador o con curl
http://localhost:3000/practice/1

# Con curl
curl http://localhost:3000/practice/1
```

### ✅ Verificación
Deberías recibir respuestas JSON con los datos de los usuarios.

### 📦 Commit Final

```bash
git add .
git commit -m "Creado metodo para obtener datos de un unico usuario"
git log --oneline
```

---

## 11. Próximos Pasos

### 🚀 ¿Qué puedes hacer ahora?

Ahora que tienes el proyecto configurado, puedes practicar:

#### 📊 Consultas Básicas con Prisma
- Filtrar usuarios por edad: `where: { age: { gte: 30 } }`
- Buscar por email: `where: { email: { contains: 'test' } }`
- Ordenar resultados: `orderBy: { createdAt: 'desc' }`
- Limitar resultados: `take: 10, skip: 5`

#### 🔗 Expandir el Esquema
- Agregar una tabla `Post` relacionada con `User`
- Crear relaciones uno-a-muchos
- Implementar relaciones muchos-a-muchos
- Practicar consultas con `include` y `select`

#### 🛠️ Nuevos Métodos en el Servicio
- `create()`: Crear nuevos usuarios
- `update()`: Actualizar usuarios existentes
- `delete()`: Eliminar usuarios
- Consultas complejas con múltiples filtros

#### 📚 Recursos Adicionales
- [Documentación de Prisma](https://www.prisma.io/docs)
- [Documentación de NestJS](https://docs.nestjs.com)
- [Prisma Client API Reference](https://www.prisma.io/docs/reference/api-reference/prisma-client-reference)

---

## 🎓 Conceptos Clave Aprendidos

- ✅ Configuración de un proyecto NestJS desde cero
- ✅ Integración de Prisma ORM con SQLite
- ✅ Uso del patrón de módulos, controladores y servicios de NestJS
- ✅ Creación y aplicación de migraciones con Prisma
- ✅ Generación de datos de prueba para desarrollo
- ✅ Implementación de endpoints REST básicos
- ✅ Inyección de dependencias en NestJS

---

## 📝 Notas Importantes

### ⚠️ Configuraciones Críticas

1. **moduleFormat = "cjs"** en `schema.prisma`: Necesario para compatibilidad con NestJS
2. **import 'dotenv/config'** en `prisma.service.ts`: No aparece en la documentación oficial pero es esencial
3. **ParseIntPipe** en el controlador: Valida que el ID sea un número válido

### 🔧 Comandos Útiles

```bash
# Ver la base de datos en interfaz gráfica
npx prisma studio

# Regenerar el cliente de Prisma después de cambios en schema.prisma
npx prisma generate

# Crear una nueva migración
npx prisma migrate dev --name nombre_descriptivo

# Ver el estado de las migraciones
npx prisma migrate status

# Formatear el archivo schema.prisma
npx prisma format
```

---

## 🐛 Solución de Problemas Comunes

### Error: "Cannot find module 'generated/prisma/client'"
**Solución:** Ejecuta `npx prisma generate`

### Error: "DATABASE_URL is not defined"
**Solución:** Verifica que el archivo `.env` existe y contiene `DATABASE_URL="file:./dev.db"`

### El servidor no inicia después de cambios
**Solución:** Detén el servidor (Ctrl+C) y vuelve a ejecutar `npm run start:dev`

### Los cambios en schema.prisma no se reflejan
**Solución:** Ejecuta `npx prisma migrate dev --name nombre_cambio` y luego `npx prisma generate`

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

---

**¡Felicidades! 🎉** Has completado la configuración del proyecto. Ahora estás listo para practicar y aprender Prisma con NestJS.
