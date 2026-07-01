# Módulo Ventas
+
+Arquitectura para gestionar ventas de mostrador y ventas relacionadas con reparaciones.
+El módulo está diseñado sin conexiones de base de datos y sin UI.
+
+## Objetivo
+
+Gestionar órdenes de venta completas, pagos, estados y relaciones con inventario, caja,
+clientes, reparaciones y auditoría.
+
+## Estructura del módulo
+
+- `types/salesModule.ts`: tipos de dominio para ventas, productos, pagos y auditoría.
+- `lib/validators/salesValidator.ts`: reglas de validación para creación y actualización.
+- `services/salesService.ts`: capa de negocio placeholder.
+- `lib/salesModule.ts`: exportador para futuras APIs.
+
+## Campos clave de la venta
+
+- `saleNumber`: número de venta automático.
+- `clienteId`: cliente asociado.
+- `vendorId`: vendedor.
+- `fecha`: fecha y hora.
+- `productos`: productos vendidos, cantidades, costos, precios y ganancias.
+- `totalCosto`, `totalVenta`, `totalGanancia`, `descuentoTotal`, `impuestosTotal`.
+- `observaciones`, `status`.
+
+## Métodos de pago
+
+- `Efectivo`
+- `Transferencia`
+- `Debito`
+- `Credito`
+- `FasCred`
+- `Criptomonedas`
+- `Pago pendiente`
+- `Compromete pago`
+
+Se registra también:
+
+- `fechaCompromisoPago`
+- `fechaCobro`
+- `paymentState`
+- `paymentHistory`
+
+## Integraciones preparadas
+
+El módulo está listo para integrarse con:
+
+- Inventario (descuento automático de stock).
+- Caja (movimientos automáticos).
+- Clientes.
+- Reparaciones.
+- Auditoría.
+- Inteligencia Artificial.
+
+## Funcionalidades futuras
+
+- búsqueda por código de barras.
+- búsqueda por código QR.
+- venta rápida por escáner.
+- venta de productos dentro de una reparación.
+- generación de ticket y factura.
+- envío de comprobantes por WhatsApp.
+
+## Validaciones
+
+Se validan:
+
+- existencia de fecha válida.
+- productos con cantidad y precio.
+- totales numéricos.
+- fechas de compromiso y cobro.
+
+## Preparación para APIs
+
+`lib/salesModule.ts` exporta los servicios y validadores para ser usados por rutas API
+o handlers en el servidor.
+
+## No conectado a base de datos
+
+El módulo no modifica el dashboard y no usa persistencia real.
+Está preparado para usarse con una capa de datos real en el futuro.
+
***
