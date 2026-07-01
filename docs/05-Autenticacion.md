# Módulo de Autenticación y Gestión de Usuarios

Objetivo: definir la arquitectura de login, sesión, roles y permisos para NeoCell ERP sin
conectar proveedores externos ni modificar UI existente.

1) Arquitectura de autenticación (visión general)

- Autenticación basada en sesiones firmadas (cookies HTTP-only) o tokens de acceso para APIs.
- Separación de responsabilidades:
  - `auth` (lógica de creación/verificación de sesiones y tokens)
  - `sessionStore` (adaptador para persistir sesiones - actualmente in-memory placeholder)
  - `middleware` (wrappers para proteger rutas API y helpers para server-side)
  - `models` (definidos en `prisma/schema.prisma` y tipados en `types/auth.ts`)

2) Modelos (resumen técnico)

- `Usuario`: representa usuarios del sistema; campos clave: `id`, `email`, `nombre`, `password` (hash), `rolId`, `activo`, `createdAt`, `updatedAt`.
- `Rol`: `id`, `nombre`, `descripcion` y relación con `Permiso`.
- `Permiso`: `id`, `clave` (p.ej. `reparacion:create`) y descripción; asociado a `Rol` (many-to-many).

3) Estructura de sesiones

- `Session` (estructura manejada por el servidor):
  - `id`: identificador de sesión (uuid-like)
  - `userId`: referencia al usuario autenticado
  - `token`: valor de sesión guardado en cookie HTTP-only (`neocell_session`)
  - `createdAt`, `expiresAt`
- Almacenamiento: placeholder in-memory (`lib/sessionStore.ts`) con interfaz clara para reemplazar por Redis u otro store.
- Duración recomendada: 7-30 días para sesiones persistentes; tokens de acceso más cortos si se usa API primero.

4) Middleware y protección de rutas

- `withAuth(handler)`: wrapper para Route Handlers (app/api) que valida sesión del `Request` y devuelve `401` si no hay sesión.
- `requireAuthServer(side)`: helper para server components y funciones que necesiten obtener la sesión en el server.
- Diseño: middleware liviano que solo valida la existencia y vigencia de la sesión; los permisos se comprueban dentro del handler mediante helpers `hasPermission(session, 'reparacion:update')`.

5) Flujo de autenticación (documentado)

- Login (cuando se implemente la UI):
  1. Cliente envía credenciales a `/api/auth/login`.
  2. Backend valida credenciales (comparar hash) y crea `Session`.
  3. Backend escribe cookie HTTP-only `neocell_session=<token>; Path=/; HttpOnly; Secure; SameSite=Lax`.
  4. Respuesta 200 con datos mínimos del usuario (sin password).

- Request subsiguientes:
  - Los middlewares extraen el token de la cookie y recuperan la sesión desde `sessionStore`.
  - Si la sesión es válida se asocia `req.session` (o se devuelve la sesión al handler) y se atiende la petición.
  - Si no es válida, devuelve `401` o redirige a login según contexto.

- Logout:
  - Invalidate session server-side (`sessionStore.delete(token)`) y borrar cookie en el cliente.

6) Permisos y autorización

- Verificación por rol/permiso:
  - `hasPermission(session.userId, 'reparacion:read')` que consulta el rol del usuario y sus permisos.
  - Para operaciones críticas (cobros, cambios de estado, borrado), además de permiso, auditar en `Auditoria`.

7) Implementación actual en el repositorio

- Se han añadido helpers y tipos en `types/auth.ts`, `lib/auth.ts`, `lib/sessionStore.ts` y `lib/middleware.ts`
  como implementación inicial y documentada. Estos archivos son placeholders seguros que no conectan
  a ninguna base de datos ni proveedor externo.

8) Seguridad y recomendaciones

- Guardar cookies HTTP-only y `SameSite=Lax`/`Strict` según necesidad.
- Almacenar sólo el identificador de sesión en la cookie; la sesión y sus permisos quedan en el store.
- Usar hashing robusto para contraseñas (Argon2, bcrypt) y nunca almacenar contraseñas en texto.
- Registrar auditoría de accesos y cambios sensibles.

9) Siguientes pasos (cuando autorices)

- Implementar endpoints `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`.
- Sustituir `sessionStore` in-memory por Redis o similar para producción.
- Implementar verificación de permisos y cambios en `Auditoria`.
