# Módulo Inventario
+
+Arquitectura profesional para gestionar el inventario completo de NeoCell ERP.
+
+## Objetivo
+
+Gestionar productos, stock, precios y movimientos sin conectar la base de datos.
+Preparado para futuras integraciones con Reparaciones, Ventas, Compras, Caja y IA.
+
+## Estructura del módulo
+
+- `types/inventoryModule.ts`: definiciones de dominio para productos, proveedores, ubicaciones,
+  movimientos y auditoría.
+- `lib/validators/inventoryValidator.ts`: validaciones de creación, actualización y procesos masivos.
+- `services/inventoryService.ts`: lógica de acceso a datos placeholder en memoria.
+- `lib/inventoryModule.ts`: exportador del módulo para futuras APIs.
+
+## Campos soportados por producto
+
+- `codigoInterno`
+- `codigoBarras`
+- `codigoQR`
+- `nombre`
+- `descripcion`
+- `descripcionIA`
+- `categoriaId`
+- `subcategoriaId`
+- `marca`
+- `modeloCompatible`
+- `proveedorPrincipalId`
+- `proveedoresAlternativos`
+- `precioCosto`
+- `precioUSD`
+- `cotizacionUSD`
+- `precioEfectivo`
+- `precioTransferencia`
+- `precioDebito`
+- `precioCredito`
+- `precioFasCred`
+- `precioCripto`
+- `gananciaAutomatica`
+- `margenGanancia`
+- `stockActual`
+- `stockMinimo`
+- `stockReservado`
+- `ubicacion`
+- `estante`
+- `visibleWeb`
+- `estado`
+- `fechaIngreso`
+- `fechaActualizacion`
+- `movimientos`
+- `auditoria`
+
+## Validaciones
+
+El módulo implementa validadores para:
+
+- creación de producto
+- actualización de producto
+- actualizaciones masivas de precios
+- parseo de registros CSV
+
+Se validan códigos, fechas, montos numéricos, stock y estados.
+
+## Servicios
+
+Operaciones disponibles:
+
+- `getAllProducts()`
+- `getProductById(id)`
+- `getProductByBarcode(barcode)`
+- `getProductByQr(qr)`
+- `getProductByInternalCode(codigoInterno)`
+- `createProduct(input)`
+- `updateProduct(id, updates)`
+- `deleteProduct(id)`
+- `bulkUpdatePrices(updates)`
+- `addMovement(productId, movement)`
+- `addAuditEntry(productId, audit)`
+- `searchProducts(query)`
+- `importCsvRecords(records)`
+
+## Preparación para futuras APIs
+
+`lib/inventoryModule.ts` expone servicios y validadores para que las APIs consuman el dominio.
+
+## Integraciones futuras
+
+El diseño contempla estos vínculos:
+
+- importación masiva mediante CSV.
+- actualización masiva de precios.
+- conversión automática de USD a ARS con cotización oficial.
+- búsqueda por nombre, código de barras, código QR.
+- escaneo rápido para ventas y reparaciones.
+- integración con IA para descripciones generadas.
+- integración con Reparaciones, Ventas, Compras y Caja.
+
+## Preparación para IA y automatizaciones
+
+El producto incluye `descripcionIA` y `movimientos` y `auditoria` para soportar:
+
+- generación automática de descripciones.
+- detección de productos de movimiento lento.
+- recomendaciones de reabastecimiento.
+
+## No conecta base de datos
+
+El módulo no altera el dashboard ni usa persistencia real aún.
+Todas las funcionalidades están listas para ser reemplazadas por un repositorio real.
+
***
