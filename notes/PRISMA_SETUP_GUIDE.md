# Guía de Configuración: Proyecto de Práctica NestJS + Prisma (SQLite)

Esta guía detalla paso a paso la creación y configuración de un proyecto base en NestJS enfocado en la práctica de consultas con Prisma ORM utilizando SQLite. El objetivo es preparar un entorno limpio y funcional para realizar ejercicios de modelado de datos y consultas.

---

## 1. Inicialización del Proyecto

El primer paso es crear la estructura básica de la aplicación NestJS y asegurar el control de versiones.

1.  **Instalar Nest CLI** (si no lo tienes):

    ```bash
    npm i -g @nestjs/cli
    ```

2.  **Crear el proyecto**:

    ```bash
    nest new nest-prisma-practice
    cd nest-prisma-practice
    ```

3.  **Verificar funcionamiento**:

    ```bash
    npm run start:dev
    ```

4.  **Control de versiones inicial**:
    ```bash
    git add .
    git commit -m "Initial commit"
    ```

---

## 2. Limpieza del Boilerplate

Eliminamos archivos generados por defecto que no son necesarios para este propósito específico, manteniendo el proyecto lo más limpio posible.

1.  **Eliminar archivos**:

    - `src/app.controller.spec.ts`
    - `src/app.controller.ts`
    - `src/app.service.ts`

2.  **Limpiar [src/app.module.ts](file:///c:/Desarrollo/nest-prisma-practice/src/app.module.ts)**:
    El archivo debe quedar únicamente con la estructura básica del módulo raíz.

    ```typescript
    import { Module } from "@nestjs/common";

    @Module({
      imports: [],
      controllers: [],
      providers: [],
    })
    export class AppModule {}
    ```

3.  **Guardar cambios**:
    ```bash
    git add .
    git commit -m "Eliminar archivos que no usaremos y limpiar app.module.ts"
    ```

---

## 3. Instalación y Configuración de Prisma

Preparamos el entorno para trabajar con base de datos, instalando Prisma y el adaptador para SQLite.

1.  **Instalar dependencias**:

    ```bash
    npm install @prisma/client better-sqlite3 @prisma/adapter-better-sqlite3
    npm install -D prisma dotenv
    ```

2.  **Inicializar Prisma**:

    ```bash
    npx prisma init --datasource-provider sqlite
    ```

3.  **Configurar [prisma/schema.prisma](file:///c:/Desarrollo/nest-prisma-practice/prisma/schema.prisma)**:
    Modifica el generador del cliente para asegurar compatibilidad (especialmente útil en ciertos entornos de NestJS).

    ```prisma
    generator client {
      provider     = "prisma-client"
      output       = "../generated/prisma"
      moduleFormat = "cjs" // Configuración recomendada para compatibilidad
    }

    datasource db {
      provider = "sqlite"
      url      = env("DATABASE_URL")
    }
    ```

4.  **Crear base de datos inicial**:
    Aunque no haya modelos aún, esto genera el archivo [dev.db](file:///c:/Desarrollo/nest-prisma-practice/dev.db).

    ```bash
    npx prisma migrate dev --name init_database
    ```

5.  **Generar el Prisma Client**:
    ```bash
    npx prisma generate
    ```

---

## 4. Servicio de Conexión a Base de Datos

Creamos un servicio dedicado para manejar la instancia de Prisma Client y la conexión a la base de datos.

1.  **Generar servicio**:

    ```bash
    nest g service prisma --no-spec --flat
    ```

2.  **Implementar [src/prisma.service.ts](file:///c:/Desarrollo/nest-prisma-practice/src/prisma.service.ts)**:
    Este servicio extiende `PrismaClient` y se asegura de cargar las variables de entorno correctamente.

    ```typescript
    import "dotenv/config"; // Importante para cargar variables de entorno en este contexto
    import { Injectable } from "@nestjs/common";
    import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
    import { PrismaClient } from "../generated/prisma/client"; // Asegúrate que la ruta coincida con tu output en schema.prisma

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

3.  **Guardar cambios**:
    ```bash
    git add .
    git commit -m "Instalar dependencias y configurar prisma - crear servicio de prisma"
    ```

---

## 5. Módulo de Práctica (Feature Module)

Creamos un módulo `Practice` donde realizaremos nuestros ejercicios y consultas.

1.  **Generar estructura**:

    ```bash
    nest g module practice
    nest g controller practice --no-spec
    nest g service practice --no-spec
    ```

2.  **Guardar cambios**:
    ```bash
    git add .
    git commit -m "Generar modulo, controlador y servicio para practice"
    ```

---

## 6. Integración y Primer Modelo

Conectamos el módulo de práctica con Prisma y definimos nuestro primer modelo de datos.

1.  **Definir modelo `User`** (en [prisma/schema.prisma](file:///c:/Desarrollo/nest-prisma-practice/prisma/schema.prisma)):
    Agrega este modelo para tener datos con los que practicar.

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

2.  **Aplicar migración**:

    ```bash
    npx prisma migrate dev --name creada_tabla_user
    ```

3.  **Actualizar [src/practice/practice.module.ts](file:///c:/Desarrollo/nest-prisma-practice/src/practice/practice.module.ts)**:
    Registramos el `PrismaService` como proveedor para que pueda ser inyectado.

    ```typescript
    import { Module } from "@nestjs/common";
    import { PrismaService } from "src/prisma.service";
    import { PracticeController } from "./practice.controller";
    import { PracticeService } from "./practice.service";

    @Module({
      controllers: [PracticeController],
      providers: [PracticeService, PrismaService], // Registramos el servicio
    })
    export class PracticeModule {}
    ```

4.  **Implementar [src/practice/practice.service.ts](file:///c:/Desarrollo/nest-prisma-practice/src/practice/practice.service.ts)**:
    Inyectamos `PrismaService` y preparamos un método básico (`findAll`).

    ```typescript
    import { Injectable } from "@nestjs/common";
    import { CreatePracticeDto } from "./dto/create-practice.dto";
    import { UpdatePracticeDto } from "./dto/update-practice.dto";
    import { PrismaService } from "src/prisma.service";

    @Injectable()
    export class PracticeService {
      constructor(private prisma: PrismaService) {}

      create(createPracticeDto: CreatePracticeDto) {
        return "This action adds a new practice";
      }

      findAll() {
        // Ejemplo de consulta básica
        return this.prisma.user.findMany({});
      }

      findOne(id: number) {
        return `This action returns a #${id} practice`;
      }

      update(id: number, updatePracticeDto: UpdatePracticeDto) {
        return `This action updates a #${id} practice`;
      }

      remove(id: number) {
        return `This action removes a #${id} practice`;
      }
    }
    ```

    _Nota: Asegúrate de actualizar también el controlador `practice.controller.ts` con los métodos correspondientes (GET, POST, etc.) proporcionados en el scaffold._

5.  **Guardar cambios**:
    ```bash
    git add .
    git commit -m "Modificado el modulo, controlador y servicio para practice con integracion de prisma y un modelo User"
    ```

---

## 7. Carga de Datos de Ejemplo (Seeding)

Para practicar consultas interesantes, necesitamos datos variados.

1.  **Crear archivo SQL ([prisma/sample_data.sql](file:///c:/Desarrollo/nest-prisma-practice/prisma/sample_data.sql))**:
    Crea este archivo con sentencias `INSERT` para poblar la tabla `User` con diversos casos (activos, inactivos, nulos, rangos de edad, etc.).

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
    ```

2.  **Ejecutar carga de datos**:
    Puedes ejecutar este script usando alguna extensión de SQLite en tu editor, o si tienes la herramienta de línea de comandos `sqlite3`:

    ```bash
    sqlite3 prisma/dev.db < prisma/sample_data.sql
    ```

    _Alternativamente, usa Prisma Studio con `npx prisma studio` para gestionar datos visualmente._

3.  **Verificar**:
    Corre la aplicación con `npm run start:dev` y consulta el endpoint `GET /practice`. Deberías ver la lista de usuarios.

4.  **Guardar cambios**:
    ```bash
    git add .
    git commit -m "Agregado script de datos de prueba"
    ```

---

## Recomendaciones y Mejoras

He detectado puntos que podrían optimizarse para hacer el proyecto más escalable y robusto:

1.  **Módulo Global para Prisma (`PrismaModule`)**:

    - **Observación**: Importas `PrismaService` y lo agregas a `providers` en cada módulo (ej. `PracticeModule`).
    - **Mejora**: Crea un `PrismaModule` que exporte `PrismaService` y márcalo como `@Global()`. Así no tendrás que declarar el provider en cada módulo feature, solo importar el módulo si es necesario (o ni eso si es global).

2.  **ConfigModule para Variables de Entorno**:

    - **Observación**: Usas `import 'dotenv/config'` manual.
    - **Mejora**: Utiliza `@nestjs/config`. Permite validación de esquema (con Joi o Zod) para asegurar que `DATABASE_URL` existe y simplifica la inyección de configuración.

3.  **Seed Script Automático (TypeScript)**:

    - **Observación**: Usas un archivo `.sql` manual.
    - **Mejora**: Prisma soporta seeding nativo. Crea `prisma/seed.ts` y configúralo en [package.json](file:///c:/Desarrollo/nest-prisma-practice/package.json). Esto permite correr `npx prisma db seed` de forma agnóstica a la base de datos (sirve para SQLite, Postgres, etc. sin cambiar SQL manual).

4.  **Validación de DTOs**:
    - Asegúrate de usar `class-validator` y `class-transformer` en tus DTOs para validar la entrada de datos en los endpoints.
