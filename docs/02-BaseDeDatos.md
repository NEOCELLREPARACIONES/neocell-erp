# Base de Datos

Visión general:

- Usar una base de datos relacional para mantener integridad (Postgres recomendado).
- Estructura inicial: tablas para `clientes`, `usuarios`, `roles`, `permisos`, `productos`, `ventas`, `stock`.

Recomendaciones:

- Versionado de esquema con herramientas como Flyway o Prisma Migrate.
- Definir índices en campos frecuentes de búsqueda (e.g., `cliente_id`, `sku`).
- Políticas de backup y migración en staging antes de producción.

---

Documentación detallada del modelo (primera versión profesional para Servicio Técnico)

Resumen: el esquema está pensado para manejar usuarios y roles, clientes, equipos entregados
para reparación, el catálogo de repuestos/productos, compras/ventas, caja/movimientos,
garantías, historial de equipos y auditoría de acciones críticas.

Entidades y descripción de campos
---------------------------------

- `Usuario`:
	- id (Int, PK, autoincrement)
	- email (String, único): identificación y login.
	- nombre (String): nombre completo.
	- password (String): hash de contraseña.
	- rolId (Int, FK a `Rol`): rol asignado.
	- creadoPorId (Int?, FK a `Usuario`): referencia al usuario que creó este registro (traza interna).
	- lastLogin (DateTime?): fecha del último acceso.
	- activo (Boolean): habilita/deshabilita cuenta.
	- createdAt, updatedAt (DateTime): trazabilidad.
	- Relaciones: `rol`, `ventas`, `compras`, `auditorias`, `reparacionesAsignadas`, `historialEquipos`, `movimientosCaja`.

- `Rol`:
	- id, nombre (único), descripcion, createdAt, updatedAt.
	- Relaciones: `permisos` (many-to-many implícito), `usuarios`.

- `Permiso`:
	- id, clave (String único, e.g., `reparacion:create`), descripcion.
	- Relaciones: `roles` (many-to-many).

- `Cliente`:
	- id, nombre, email?, telefono?, direccion?, dniRuc? (único), createdAt, updatedAt.
	- Relaciones: `equipos`, `ventas`.

- `Equipo`:
	- id, clienteId (FK), marca?, modelo?, serial? (index), descripcion?, fechaIngreso, createdAt, updatedAt.
	- Relaciones: `cliente`, `reparaciones`, `garantias`, `historial`.
	- Índice: `@@index([serial])` para búsquedas rápidas por número de serie.

- `Reparacion`:
	- id, equipoId (FK), descripcionFalla (texto inicial), diagnostico?, tecnicoId? (FK a `Usuario`), estado (enum `EstadoReparacion`),
		presupuesto?, costoManoObra?, fechaCreacion, fechaEntrega?, garantiaAplicada (bool), ventaId? (FK único a `Venta`).
	- Relaciones: `equipo`, `tecnico`, `venta` (opcional cuando la reparación se factura), `reparacionItems` (repuestos usados).
	- Nota: `ventaId` es único para asegurar que una reparación cerrada apunte a una sola factura/venta.

- `ReparacionRepuesto` (tabla intermedia):
	- id, reparacionId (FK), productoId (FK), cantidad, precioUnit?
	- Relaciona repuestos/consumibles usados en cada reparación.

- `HistorialEquipo`:
	- id, equipoId (FK), tipo (string: "ingreso","nota","reparacion"...), nota?, fecha, creadoPor (usuario FK).
	- Guarda eventos y anotaciones relevantes sobre el equipo a lo largo del tiempo.

- `Producto`:
	- id, nombre, sku? (único), descripcion?, precioCosto?, precioVenta?, categoriaId?, proveedorId?, stock (Int), createdAt, updatedAt.
	- Relaciones: `categoria`, `proveedor`, `compraItems`, `ventaItems`, `reparacionItems`.
	- Índices: `@unique` en `sku` para referencia y búsquedas rápidas.

- `Categoria`:
	- id, nombre (único), productos[].

- `Proveedor`:
	- id, nombre, contacto?, telefono?, direccion?, compras[], productos[] (referencia inversa).

- `Compra` y `CompraItem`:
	- Compra: id, proveedorId, usuarioId (quien registró la compra), fecha, total, items[]
	- CompraItem: id, compraId, productoId, cantidad, precioUnit
	- Registra entradas de stock y costos asociados.

- `Venta` y `VentaItem`:
	- Venta: id, clienteId?, usuarioId?, fecha, total, items[], reparacion? (posible link si la venta cierra la reparación)
	- VentaItem: id, ventaId, productoId, cantidad, precioUnit

- `Caja` y `MovimientoCaja`:
	- Caja: id, nombre, saldo (Float), moneda (def: "PEN"), movimientos[]
	- MovimientoCaja: id, cajaId, tipo (enum `TipoMovimiento`: INGRESO/EGRESO), monto, descripcion?, usuarioId?, fecha
	- La suma de movimientos debe reflejar el `saldo` de la caja; sugerir en la lógica de negocio reconciliaciones periódicas.

- `Garantia`:
	- id, descripcion?, inicio (DateTime), fin (DateTime), equipoId? (FK)
	- Modela garantías aplicables a equipos/reparaciones.

- `Auditoria`:
	- id, usuarioId?, entidad (string), entidadId (int), accion (string), cambios (Json?), ip?, createdAt
	- Registro de cambios y acciones críticas para trazabilidad y cumplimiento.

Relaciones entre tablas (visión general)
---------------------------------------

- `Usuario` 1:N `Venta` / `Compra` / `MovimientoCaja` / `HistorialEquipo` — usuarios realizan acciones.
- `Rol` 1:N `Usuario` — each user has one role; `Rol-Permiso` many-to-many for autorización fina.
- `Cliente` 1:N `Equipo` — un cliente puede entregar múltiples equipos.
- `Equipo` 1:N `Reparacion` — un equipo puede tener muchas reparaciones a lo largo del tiempo.
- `Reparacion` 1:N `ReparacionRepuesto` N:1 `Producto` — repuestos usados por reparación.
- `Compra` 1:N `CompraItem` N:1 `Producto` — entrada de stock desde proveedores.
- `Venta` 1:N `VentaItem` N:1 `Producto` — ventas que afectan stock y facturación.
- `Caja` 1:N `MovimientoCaja` — movimientos que afectan el saldo.
- `Garantia` N:1 `Equipo` — se asume que una garantía puede aplicarse a un equipo;
	si se requiere estricta 1:1, revisar diseño (actualmente `Equipo` puede tener múltiples `garantias`).

Descripción de campos importantes y consideraciones
-------------------------------------------------

- Llaves primarias: `id` autoincrementales en todas las tablas principales para simplicidad y rendimiento.
- Campos únicos: `Usuario.email`, `Producto.sku`, `Cliente.dniRuc` para integridad y rápida búsqueda.
- Fechas: `createdAt` y `updatedAt` con `now()`/@updatedAt para trazabilidad automática.
- Enum `EstadoReparacion`: controla el flujo de atención técnica (CREADA → EN_REVISION → EN_REPARACION → REPARADA → ENTREGADA / CANCELADA).
- Campo `ventaId` en `Reparacion` marcado como único para evitar múltiples facturas por la misma reparación.

Índices importantes
-------------------

- `Equipo.serial` indexado (`@@index`) para búsquedas por número de serie (frecuente en taller).
- Índices únicos en `Usuario.email`, `Producto.sku`, `Cliente.dniRuc`.
- Para consultas frecuentes considerar índices compuestos según requerimientos: e.g., `(equipoId, estado)` en `Reparacion` para listados por estado.

Integridad y reglas de negocio (sugeridas)
-----------------------------------------

- Validar estado de `Reparacion` antes de aplicar cambios (p.ej., no facturar si `CANCELADA`).
- Transacciones: operaciones que afectan stock, movimientos de caja y ventas deben ejecutarse en transacción atómica.
- Reconciliación de `Caja`: al menos diaria o por cierre de turno.

Futuras ampliaciones previstas
------------------------------

- Historial de precios por `Producto` (auditar cambios en `precioCosto`/`precioVenta`).
- Módulo de contabilidad: conectar `Ventas` y `Compras` con asientos contables.
- Control avanzado de stock: ubicaciones por almacén, lote, fecha de vencimiento.
- Contratos y SLA de servicio para clientes (tiempos de respuesta, prioridad).
- Integración con pasarelas de pago y facturación electrónica.
- Multi-sucursal y multi-moneda: extender `Caja` y `Producto` para soportar esto.
- Reportes y métricas: tablas agregadas o materializadas para rendimiento.

Notas finales
------------

- Este documento describe la primera versión del modelo relacional; está alineado con el `prisma/schema.prisma`
	presente en el repositorio y pensado para Postgres.
- No se realizó conexión a la base de datos ni se generaron migraciones; el esquema fue validado con `npx prisma validate`.
