2.4 Ejemplos de uso de los endpoints
Aquí te muestro cómo probar cada endpoint:
bash# NIVEL 2 - FILTROS WHERE

# Usuarios activos

curl http://localhost:3000/practice/active

# Usuario por email

curl http://localhost:3000/practice/email/juan.perez@email.com

# Usuarios mayores de 30

curl http://localhost:3000/practice/older-than/30

# Usuarios con 30 o más años

curl http://localhost:3000/practice/age-gte/30

# Usuarios menores de 25

curl http://localhost:3000/practice/younger-than/25

# Usuarios sin edad

curl http://localhost:3000/practice/without-age

# Usuarios con edad

curl http://localhost:3000/practice/with-age

# Usuarios con edades específicas (25, 30, 35)

curl http://localhost:3000/practice/by-ages?ages=25,30,35

# Usuarios cuyo nombre contiene "Juan"

curl http://localhost:3000/practice/name-contains/Juan

# Usuarios cuyo nombre empieza con "Maria"

curl http://localhost:3000/practice/name-starts-with/Maria

# Usuarios entre 25 y 40 años

curl http://localhost:3000/practice/age-range?min=25&max=40

# Usuarios creados en los últimos 7 días

curl http://localhost:3000/practice/created-last-days/7

# NIVEL 3 - OPERADORES LÓGICOS

# Usuarios activos mayores de 30

curl http://localhost:3000/practice/active-older-30

# Usuarios jóvenes (<25) o mayores (>40)

curl http://localhost:3000/practice/young-or-old

# Usuarios activos o mayores de 50

curl http://localhost:3000/practice/active-or-senior

# Usuarios inactivos

curl http://localhost:3000/practice/inactive

# Búsqueda por nombre o email

curl http://localhost:3000/practice/search/test

# Filtros dinámicos combinados

curl "http://localhost:3000/practice/dynamic-filters?isActive=true&minAge=25&maxAge=40&searchName=Juan"
2.5 Resumen de Operadores
Operadores de Comparación:

equals o valor directo: igualdad exacta
gt: mayor que (greater than)
gte: mayor o igual (greater than or equal)
lt: menor que (less than)
lte: menor o igual (less than or equal)
not: diferente de
in: valor está en lista
notIn: valor NO está en lista

Operadores de Texto:

contains: contiene el texto
startsWith: empieza con
endsWith: termina con
mode: 'insensitive': búsqueda sin distinción de mayúsculas (no en SQLite)

Operadores Lógicos:

AND: todas las condiciones deben cumplirse (implícito o explícito)
OR: al menos una condición debe cumplirse
NOT: niega la condición

Valores Especiales:

null: para buscar valores nulos
{ not: null }: para buscar valores no nulos
