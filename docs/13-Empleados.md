# Módulo Empleados y Técnicos

Arquitectura para administrar todo el personal de NeoCell ERP sin UI ni persistencia real.

## Objetivo

Gestionar empleados, técnicos, horarios, comisiones, salario y acciones del personal.

## Estructura del módulo

- `types/empleadosModule.ts`: tipos de dominio para empleados, horarios, acciones y métricas.
- `lib/validators/empleadosValidator.ts`: validaciones de creación y actualización.
- `services/empleadosService.ts`: servicios en memoria para operaciones de empleados.
- `lib/empleadosModule.ts`: exportador para futuras APIs.

## Cobertura de cada empleado

Cada empleado soporta:

- código interno.
- nombre.
- apellido.
- DNI.
- fecha de nacimiento.
- teléfono.
- WhatsApp.
- email.
- dirección.
- fecha de ingreso.
- cargo.
- rol del sistema.
- estado (Activo/Inactivo).
- sucursal.
- horarios de trabajo.
- comisión por ventas.
- comisión por reparaciones.
- salario.
- observaciones.
- fotografía.
- firma digital.
- auditoría.

## Registro de actividades para cada empleado

Preparado para registrar:

- reparaciones realizadas.
- ventas realizadas.
- aperturas y cierres de caja.
- cambios de stock.
- cambios de precios.
- descuentos autorizados.
- acciones importantes dentro del sistema.

## Integraciones futuras

Preparado para integrarse con:

- Reparaciones.
- Ventas.
- Caja.
- Inventario.
- Auditoría.
- Inteligencia Artificial.

## Capacidades de IA futuras

La IA podrá analizar:

- rendimiento por técnico.
- tiempo promedio por reparación.
- productividad.
- ventas por empleado.
- errores frecuentes.
- recomendaciones de capacitación.

## Validaciones

Se validan:

- datos personales obligatorios.
- fechas válidas.
- salarios y comisiones no negativas.
- horarios completos.
- acciones registradas con fecha y usuario.

## Preparación para APIs

- `lib/empleadosModule.ts` exporta servicios y validadores.
- El servicio en memoria puede reemplazarse por una capa real de datos.
- Los tipos preparan integraciones con todos los dominios financieros y operativos.

## No conectado a base de datos

El módulo no modifica el dashboard y no usa persistencia real.
Está preparado para conectarse a base de datos y APIs en el futuro.
