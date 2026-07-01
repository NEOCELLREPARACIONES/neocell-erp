# Módulo Proveedores y Compras

Arquitectura profesional para administrar compras y proveedores en NeoCell ERP.

## Objetivo

Gestionar proveedores, compras, auditoría y preparar el sistema para integraciones futuras con Inventario, Caja y IA.

## Estructura del módulo

- `types/proveedoresComprasModule.ts`: tipos de dominio para proveedores y compras.
- `lib/validators/proveedoresComprasValidator.ts`: validaciones de creación y actualización.
- `services/proveedoresComprasService.ts`: servicios en memoria para operaciones de proveedores y compras.
- `lib/proveedoresComprasModule.ts`: exportador para futuras APIs.

## Dominio PROVEEDORES

Cada proveedor soporta:

- código interno.
- razón social.
- nombre comercial.
- CUIT.
- condición fiscal.
- persona de contacto.
- teléfono.
- WhatsApp.
- email.
- dirección.
- ciudad.
- provincia.
- país.
- observaciones.
- estado (Activo / Inactivo).
- auditoría.

## Dominio COMPRAS

Cada compra soporta:

- número de compra automático.
- proveedor.
- fecha.
- usuario responsable.
- productos comprados.
- cantidades.
- precio unitario.
- precio total.
- moneda (ARS / USD).
- cotización utilizada.
- descuentos.
- impuestos.
- gastos adicionales.
- estado (Pendiente / Recibida / Cancelada).
- observaciones.
- archivos adjuntos.
- auditoría.

## Funciones futuras preparadas

- importación masiva de productos mediante CSV.
- actualización automática de stock al recibir una compra.
- actualización del costo promedio.
- generación automática de cuentas por pagar.
- integración futura con Caja.
- integración futura con Inventario.
- integración futura con IA para recomendar compras según historial de ventas y reparaciones.

## Validaciones

Se validan:

- proveedor con datos obligatorios.
- compras con fecha y responsable.
- productos con cantidad y precio unitario.
- totales no negativos.
- adjuntos con nombre de archivo.

## Preparación para APIs

- `lib/proveedoresComprasModule.ts` exporta servicios y validadores para ser usados por rutas API.
- Los tipos y servicios en memoria pueden reemplazarse por una capa de datos reales.
- El módulo está listo para integraciones transversales con otros dominios.

## No conectado a base de datos

El módulo no modifica el dashboard y no usa persistencia real.
Está preparado para enlazarse con una base de datos y APIs en el futuro.
