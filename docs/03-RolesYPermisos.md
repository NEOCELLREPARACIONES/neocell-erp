# Roles y Permisos

Modelo inicial:

- `SuperAdmin`: acceso total a todos los módulos.
- `Admin`: gestión de datos maestros y configuración.
- `Vendedor`: acceso a ventas y clientes.
- `Almacen`: gestión de inventario y movimientos.

Implementación:

- Guardas en backend que comprueben permisos por endpoint.
- Mapeo de permisos finos por acción (`crear`, `leer`, `actualizar`, `borrar`).
- UI: no mostrar acciones cuando el usuario no tenga permiso.
