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
SELECT 
    id, 
    email, 
    name, 
    age, 
    isActive,
    date(createdAt) as created_date
FROM User 
ORDER BY createdAt DESC 
LIMIT 10;