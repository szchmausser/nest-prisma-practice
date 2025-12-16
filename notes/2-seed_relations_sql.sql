-- ==========================================
-- DATOS DE EJEMPLO CON RELACIONES
-- ==========================================

-- Limpiar datos (en orden inverso por foreign keys)
DELETE FROM UserCategory;
DELETE FROM PostCategory;
DELETE FROM Comment;
DELETE FROM Post;
DELETE FROM Profile;
DELETE FROM Category;
-- User ya tiene datos, no lo limpiamos

-- ==========================================
-- PERFILES (ONE-TO-ONE con User)
-- ==========================================

INSERT INTO Profile (bio, avatar, userId, createdAt, updatedAt) VALUES
('Desarrollador Full Stack apasionado por la tecnología', 'https://avatar.com/juan.jpg', 1, datetime('now'), datetime('now')),
('Diseñadora UX/UI con 10 años de experiencia', 'https://avatar.com/maria.jpg', 2, datetime('now'), datetime('now')),
('Product Manager enfocado en innovación', 'https://avatar.com/carlos.jpg', 3, datetime('now'), datetime('now')),
('Estudiante de Ingeniería en Software', 'https://avatar.com/ana.jpg', 4, datetime('now'), datetime('now')),
('Arquitecto de Software y Tech Lead', 'https://avatar.com/luis.jpg', 5, datetime('now'), datetime('now'));

-- ==========================================
-- CATEGORÍAS
-- ==========================================

INSERT INTO Category (name, description, createdAt, updatedAt) VALUES
('Tecnología', 'Artículos sobre tecnología y programación', datetime('now'), datetime('now')),
('Diseño', 'Contenido sobre diseño y UX', datetime('now'), datetime('now')),
('Negocios', 'Estrategia y gestión empresarial', datetime('now'), datetime('now')),
('Educación', 'Recursos educativos y tutoriales', datetime('now'), datetime('now')),
('Lifestyle', 'Estilo de vida y bienestar', datetime('now'), datetime('now'));

-- ==========================================
-- POSTS (ONE-TO-MANY con User)
-- ==========================================

-- Posts de Juan Pérez (userId = 1)
INSERT INTO Post (title, content, published, viewCount, authorId, createdAt, updatedAt) VALUES
('Introducción a TypeScript', 'TypeScript es un superset de JavaScript que añade tipos estáticos...', 1, 150, 1, datetime('now', '-20 days'), datetime('now', '-5 days')),
('Prisma ORM: La guía definitiva', 'Prisma es un ORM moderno para Node.js y TypeScript...', 1, 300, 1, datetime('now', '-15 days'), datetime('now', '-2 days')),
('Mi primer post en draft', 'Este es un borrador que aún no publico...', 0, 0, 1, datetime('now', '-1 day'), datetime('now', '-1 day'));

-- Posts de María González (userId = 2)
INSERT INTO Post (title, content, published, viewCount, authorId, createdAt, updatedAt) VALUES
('Principios de diseño UX', 'El diseño centrado en el usuario es fundamental...', 1, 250, 2, datetime('now', '-18 days'), datetime('now', '-3 days')),
('Colores en interfaces modernas', 'La psicología del color aplicada al diseño web...', 1, 180, 2, datetime('now', '-10 days'), datetime('now', '-1 day'));

-- Posts de Carlos Rodríguez (userId = 3)
INSERT INTO Post (title, content, published, viewCount, authorId, createdAt, updatedAt) VALUES
('Cómo liderar equipos remotos', 'La gestión de equipos distribuidos requiere...', 1, 420, 3, datetime('now', '-25 days'), datetime('now', '-7 days')),
('OKRs para startups', 'Implementar objetivos y resultados clave...', 1, 350, 3, datetime('now', '-12 days'), datetime('now', '-4 days'));

-- Posts de Ana Martínez (userId = 4)
INSERT INTO Post (title, content, published, viewCount, authorId, createdAt, updatedAt) VALUES
('Aprendiendo React en 2024', 'Mi experiencia aprendiendo React desde cero...', 1, 200, 4, datetime('now', '-8 days'), datetime('now', '-2 days')),
('Tips para estudiantes de programación', 'Consejos prácticos para novatos en el código...', 1, 280, 4, datetime('now', '-5 days'), datetime('now', '-1 day'));

-- Posts de Luis García (userId = 5)
INSERT INTO Post (title, content, published, viewCount, authorId, createdAt, updatedAt) VALUES
('Arquitectura de microservicios', 'Diseñando sistemas escalables y mantenibles...', 1, 500, 5, datetime('now', '-30 days'), datetime('now', '-10 days')),
('Clean Code en práctica', 'Principios de código limpio aplicados...', 1, 450, 5, datetime('now', '-14 days'), datetime('now', '-3 days')),
('Draft: Patrones de diseño', 'Borrador sobre patrones...', 0, 0, 5, datetime('now', '-1 day'), datetime('now', '-1 day'));

-- ==========================================
-- COMENTARIOS (ONE-TO-MANY con Post)
-- ==========================================

-- Comentarios en post 1 (Introducción a TypeScript)
INSERT INTO Comment (content, postId, authorName, createdAt, updatedAt) VALUES
('Excelente introducción! Muy clara', 1, 'Pedro López', datetime('now', '-19 days'), datetime('now', '-19 days')),
('Me ayudó mucho este artículo', 1, 'Laura Martínez', datetime('now', '-18 days'), datetime('now', '-18 days')),
('¿Podrías hacer más tutoriales?', 1, 'Diego Ruiz', datetime('now', '-17 days'), datetime('now', '-17 days'));

-- Comentarios en post 2 (Prisma ORM)
INSERT INTO Comment (content, postId, authorName, createdAt, updatedAt) VALUES
('Prisma es increíble, gracias por compartir', 2, 'Sofia Torres', datetime('now', '-14 days'), datetime('now', '-14 days')),
('Tengo una pregunta sobre las relaciones', 2, 'Miguel Ángel', datetime('now', '-13 days'), datetime('now', '-13 days')),
('Muy completo el artículo', 2, 'Carmen Díaz', datetime('now', '-12 days'), datetime('now', '-12 days')),
('Lo estoy implementando en mi proyecto', 2, 'Roberto Sánchez', datetime('now', '-10 days'), datetime('now', '-10 days'));

-- Comentarios en post 4 (Principios de diseño UX)
INSERT INTO Comment (content, postId, authorName, createdAt, updatedAt) VALUES
('Como diseñador, esto es oro puro', 4, 'Patricia Morales', datetime('now', '-17 days'), datetime('now', '-17 days')),
('Aplicaré estos principios mañana mismo', 4, 'Javier Fernández', datetime('now', '-16 days'), datetime('now', '-16 days'));

-- Comentarios en post 6 (Cómo liderar equipos remotos)
INSERT INTO Comment (content, postId, authorName, createdAt, updatedAt) VALUES
('Justo lo que necesitaba leer', 6, 'Elena Castro', datetime('now', '-24 days'), datetime('now', '-24 days')),
('Muy buenos consejos prácticos', 6, 'Antonio Vargas', datetime('now', '-23 days'), datetime('now', '-23 days')),
('¿Tienes más recursos sobre este tema?', 6, 'Isabel Jiménez', datetime('now', '-22 days'), datetime('now', '-22 days'));

-- Comentarios en post 10 (Clean Code en práctica)
INSERT INTO Comment (content, postId, authorName, createdAt, updatedAt) VALUES
('Este artículo cambió mi forma de programar', 10, 'Fernando Ortiz', datetime('now', '-13 days'), datetime('now', '-13 days')),
('Muy didáctico y práctico', 10, 'Lucía Blanco', datetime('now', '-12 days'), datetime('now', '-12 days'));

-- ==========================================
-- RELACIONES MANY-TO-MANY
-- ==========================================

-- PostCategory (Posts con sus categorías)
INSERT INTO PostCategory (postId, categoryId, assignedAt) VALUES
-- Post 1: Tecnología y Educación
(1, 1, datetime('now', '-20 days')),
(1, 4, datetime('now', '-20 days')),
-- Post 2: Tecnología y Educación
(2, 1, datetime('now', '-15 days')),
(2, 4, datetime('now', '-15 days')),
-- Post 4: Diseño
(4, 2, datetime('now', '-18 days')),
-- Post 5: Diseño
(5, 2, datetime('now', '-10 days')),
-- Post 6: Negocios
(6, 3, datetime('now', '-25 days')),
-- Post 7: Negocios
(7, 3, datetime('now', '-12 days')),
-- Post 8: Tecnología y Educación
(8, 1, datetime('now', '-8 days')),
(8, 4, datetime('now', '-8 days')),
-- Post 9: Tecnología
(9, 1, datetime('now', '-30 days')),
-- Post 10: Tecnología y Educación
(10, 1, datetime('now', '-14 days')),
(10, 4, datetime('now', '-14 days'));

-- UserCategory (Usuarios con sus intereses)
INSERT INTO UserCategory (userId, categoryId, assignedAt) VALUES
-- Juan: Tecnología y Educación
(1, 1, datetime('now', '-30 days')),
(1, 4, datetime('now', '-30 days')),
-- María: Diseño
(2, 2, datetime('now', '-25 days')),
-- Carlos: Negocios y Tecnología
(3, 3, datetime('now', '-20 days')),
(3, 1, datetime('now', '-20 days')),
-- Ana: Tecnología y Educación
(4, 1, datetime('now', '-18 days')),
(4, 4, datetime('now', '-18 days')),
-- Luis: Tecnología
(5, 1, datetime('now', '-15 days'));

-- Verificar datos
SELECT 'Users' as tabla, COUNT(*) as total FROM User
UNION ALL
SELECT 'Profiles', COUNT(*) FROM Profile
UNION ALL
SELECT 'Categories', COUNT(*) FROM Category
UNION ALL
SELECT 'Posts', COUNT(*) FROM Post
UNION ALL
SELECT 'Comments', COUNT(*) FROM Comment
UNION ALL
SELECT 'PostCategory', COUNT(*) FROM PostCategory
UNION ALL
SELECT 'UserCategory', COUNT(*) FROM UserCategory;
