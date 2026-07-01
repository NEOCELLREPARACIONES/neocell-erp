# Arquitectura

Resumen de la arquitectura actual:

- Frontend: Next.js (app router) con componentes React y estilos globales.
- Backend: API routes en el mismo repositorio (Next.js Route Handlers) y servicios en `services/`.
- Persistencia: `db.ts` y acceso a base de datos centralizado en `lib/` y `services/`.

Patrones y recomendaciones:

- Separar módulos por dominio en carpetas bajo `app/` y `services/`.
- Usar interfaces/types en `types/` para contratos compartidos.
- Configurar CI para builds y tests automáticos.
