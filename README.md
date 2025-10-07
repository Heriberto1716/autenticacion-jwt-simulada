# Proyecto: Simulación de Autenticación con Token (Frontend)
Repositorio de ejemplo que implementa:
- Formulario de inicio de sesión.
- Simulación de token (persistencia en localStorage).
- Protección de rutas (dashboard, admin).
- Control de acceso por rol.

## Ejecución
1. Abrir la carpeta en Visual Studio Code.
2. Instalar la extensión *Live Server* (Ritwick Dey).
3. Abrir `index.html` con *Live Server*.
4. Usar las credenciales de prueba que aparecen en la página.

## Credenciales de prueba
- admin / 1234  (Administrador)
- juan / juan123 (Editor)
- maria / maria123 (Analista)
- invitado / guest (Invitado)

## ¿Qué contiene:
- index.html — formulario de login con instrucciones.
- dashboard.html — ruta protegida que muestra nombre y rol.
- admin.html — página solo accesible para usuarios con rol Administrador.
- js/auth.js — módulo de autenticación con comentarios técnicos.
- js/middleware.js — lógica de protección de rutas y control por roles.

