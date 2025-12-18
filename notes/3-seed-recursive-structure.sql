-- ==========================================
-- PLAN DE CUENTAS CONTABLE - ESTRUCTURA RECURSIVA
-- ==========================================

-- Limpiar datos
DELETE FROM Account;
DELETE FROM sqlite_sequence WHERE name='Account';

-- ==========================================
-- NIVEL 1: CUENTAS RAÍZ (parentId = NULL)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- 1. ACTIVOS
('1', 'ACTIVOS', 'Recursos controlados por la empresa', 'ASSET', 0, 1, NULL, 1, datetime('now'), datetime('now')),

-- 2. PASIVOS
('2', 'PASIVOS', 'Obligaciones de la empresa', 'LIABILITY', 0, 1, NULL, 1, datetime('now'), datetime('now')),

-- 3. PATRIMONIO
('3', 'PATRIMONIO', 'Capital y resultados acumulados', 'EQUITY', 0, 1, NULL, 1, datetime('now'), datetime('now')),

-- 4. INGRESOS
('4', 'INGRESOS', 'Entradas de recursos', 'INCOME', 0, 1, NULL, 1, datetime('now'), datetime('now')),

-- 5. GASTOS
('5', 'GASTOS', 'Salidas de recursos', 'EXPENSE', 0, 1, NULL, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 2: SUBCUENTAS DE ACTIVOS (parentId = 1)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Activos Corrientes
('1.1', 'ACTIVOS CORRIENTES', 'Activos de corto plazo', 'ASSET', 0, 2, 1, 1, datetime('now'), datetime('now')),

-- Activos No Corrientes
('1.2', 'ACTIVOS NO CORRIENTES', 'Activos de largo plazo', 'ASSET', 0, 2, 1, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 3: SUBCUENTAS DE ACTIVOS CORRIENTES (parentId = 6)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Efectivo y Equivalentes
('1.1.1', 'EFECTIVO Y EQUIVALENTES', 'Dinero disponible', 'ASSET', 50000, 3, 6, 1, datetime('now'), datetime('now')),

-- Cuentas por Cobrar
('1.1.2', 'CUENTAS POR COBRAR', 'Deudas de clientes', 'ASSET', 30000, 3, 6, 1, datetime('now'), datetime('now')),

-- Inventarios
('1.1.3', 'INVENTARIOS', 'Mercadería para venta', 'ASSET', 45000, 3, 6, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 4: SUBCUENTAS DE EFECTIVO (parentId = 8)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Caja
('1.1.1.1', 'CAJA', 'Efectivo en caja', 'ASSET', 5000, 4, 8, 1, datetime('now'), datetime('now')),

-- Bancos
('1.1.1.2', 'BANCOS', 'Cuentas bancarias', 'ASSET', 45000, 4, 8, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 5: SUBCUENTAS DE BANCOS (parentId = 12)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Banco Nacional - Cuenta Corriente
('1.1.1.2.1', 'Banco Nacional - CC', 'Cuenta corriente principal', 'ASSET', 25000, 5, 12, 1, datetime('now'), datetime('now')),

-- Banco Nacional - Cuenta Ahorros
('1.1.1.2.2', 'Banco Nacional - Ahorros', 'Cuenta de ahorros', 'ASSET', 15000, 5, 12, 1, datetime('now'), datetime('now')),

-- Banco Internacional
('1.1.1.2.3', 'Banco Internacional', 'Cuenta en moneda extranjera', 'ASSET', 5000, 5, 12, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 3: SUBCUENTAS DE ACTIVOS NO CORRIENTES (parentId = 7)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Propiedad, Planta y Equipo
('1.2.1', 'PROPIEDAD, PLANTA Y EQUIPO', 'Activos fijos', 'ASSET', 200000, 3, 7, 1, datetime('now'), datetime('now')),

-- Activos Intangibles
('1.2.2', 'ACTIVOS INTANGIBLES', 'Software, patentes, etc.', 'ASSET', 15000, 3, 7, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 4: SUBCUENTAS DE PROPIEDAD, PLANTA Y EQUIPO (parentId = 16)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Terrenos
('1.2.1.1', 'TERRENOS', 'Terrenos propiedad de la empresa', 'ASSET', 100000, 4, 16, 1, datetime('now'), datetime('now')),

-- Edificios
('1.2.1.2', 'EDIFICIOS', 'Construcciones', 'ASSET', 80000, 4, 16, 1, datetime('now'), datetime('now')),

-- Vehículos
('1.2.1.3', 'VEHÍCULOS', 'Flota de vehículos', 'ASSET', 20000, 4, 16, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 2: SUBCUENTAS DE PASIVOS (parentId = 2)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Pasivos Corrientes
('2.1', 'PASIVOS CORRIENTES', 'Obligaciones de corto plazo', 'LIABILITY', 0, 2, 2, 1, datetime('now'), datetime('now')),

-- Pasivos No Corrientes
('2.2', 'PASIVOS NO CORRIENTES', 'Obligaciones de largo plazo', 'LIABILITY', 0, 2, 2, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 3: SUBCUENTAS DE PASIVOS CORRIENTES (parentId = 21)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Cuentas por Pagar
('2.1.1', 'CUENTAS POR PAGAR', 'Deudas a proveedores', 'LIABILITY', 25000, 3, 21, 1, datetime('now'), datetime('now')),

-- Préstamos Corto Plazo
('2.1.2', 'PRÉSTAMOS CORTO PLAZO', 'Deudas bancarias CP', 'LIABILITY', 15000, 3, 21, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 2: SUBCUENTAS DE PATRIMONIO (parentId = 3)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Capital Social
('3.1', 'CAPITAL SOCIAL', 'Aporte de socios', 'EQUITY', 150000, 2, 3, 1, datetime('now'), datetime('now')),

-- Resultados Acumulados
('3.2', 'RESULTADOS ACUMULADOS', 'Utilidades retenidas', 'EQUITY', 75000, 2, 3, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 2: SUBCUENTAS DE INGRESOS (parentId = 4)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Ingresos Operacionales
('4.1', 'INGRESOS OPERACIONALES', 'Ingresos por actividad principal', 'INCOME', 0, 2, 4, 1, datetime('now'), datetime('now')),

-- Ingresos No Operacionales
('4.2', 'INGRESOS NO OPERACIONALES', 'Otros ingresos', 'INCOME', 0, 2, 4, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 3: SUBCUENTAS DE INGRESOS OPERACIONALES (parentId = 26)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Ventas
('4.1.1', 'VENTAS', 'Ingresos por ventas', 'INCOME', 250000, 3, 26, 1, datetime('now'), datetime('now')),

-- Servicios
('4.1.2', 'SERVICIOS', 'Ingresos por servicios', 'INCOME', 80000, 3, 26, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 2: SUBCUENTAS DE GASTOS (parentId = 5)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Gastos Operacionales
('5.1', 'GASTOS OPERACIONALES', 'Gastos de operación', 'EXPENSE', 0, 2, 5, 1, datetime('now'), datetime('now')),

-- Gastos No Operacionales
('5.2', 'GASTOS NO OPERACIONALES', 'Otros gastos', 'EXPENSE', 0, 2, 5, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 3: SUBCUENTAS DE GASTOS OPERACIONALES (parentId = 30)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Gastos de Personal
('5.1.1', 'GASTOS DE PERSONAL', 'Sueldos y salarios', 'EXPENSE', 80000, 3, 30, 1, datetime('now'), datetime('now')),

-- Gastos Administrativos
('5.1.2', 'GASTOS ADMINISTRATIVOS', 'Gastos de administración', 'EXPENSE', 25000, 3, 30, 1, datetime('now'), datetime('now')),

-- Gastos de Ventas
('5.1.3', 'GASTOS DE VENTAS', 'Comisiones y marketing', 'EXPENSE', 35000, 3, 30, 1, datetime('now'), datetime('now'));

-- ==========================================
-- NIVEL 4: SUBCUENTAS DE GASTOS DE PERSONAL (parentId = 31)
-- ==========================================

INSERT INTO Account (code, name, description, type, balance, level, parentId, isActive, createdAt, updatedAt) VALUES
-- Sueldos
('5.1.1.1', 'SUELDOS', 'Sueldos base', 'EXPENSE', 60000, 4, 31, 1, datetime('now'), datetime('now')),

-- Beneficios Sociales
('5.1.1.2', 'BENEFICIOS SOCIALES', 'Cargas sociales', 'EXPENSE', 20000, 4, 31, 1, datetime('now'), datetime('now'));

-- Verificar estructura
SELECT 
    id,
    code,
    name,
    level,
    parentId,
    type,
    balance
FROM Account 
ORDER BY code;

-- Contar por nivel
SELECT 
    level,
    COUNT(*) as cantidad
FROM Account
GROUP BY level
ORDER BY level;