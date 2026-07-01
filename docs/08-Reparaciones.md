# Módulo Reparaciones
+
+Este módulo define la arquitectura del dominio de reparaciones para un servicio técnico profesional.
+Incluye tipos, validadores, servicios y preparación para futuras APIs, sin conectar la base de datos.
+
+## Objetivo
+
+Gestionar órdenes de reparación completas y preparadas para integrar inventario, caja, ventas,
+WhatsApp, inteligencia artificial y auditoría.
+
+## Estructura del módulo
+
+- `types/repairModule.ts`: tipos centrales del dominio de reparaciones.
+- `lib/validators/repairValidator.ts`: reglas de validación para creación y actualización.
+- `services/repairService.ts`: capa de servicios en memoria.
+- `lib/repairModule.ts`: exportador para futuras APIs.
+
+## Campos clave de la orden de reparación
+
+- `orderNumber`: número automático en formato `NC-AAAA-000001`.
+- `clienteId`: cliente asociado.
+- `equipoId`: equipo asociado.
+- `technicianId`: técnico asignado.
+- `status`: estado de la reparación.
+- `priority`: prioridad.
+- `fechaIngreso`, `fechaPrometidaRetiro`, `fechaEstimadaEntrega`, `fechaRealEntrega`.
+- `diagnostico`, `presupuesto`, `manoObra`.
+- `repuestos` utilizados.
+- `tiempoEstimadoHoras`, `tiempoRealHoras`.
+- `garantiaId`, `garantiaDescripcion`.
+- `fotos` antes/después.
+- `videos`.
+- `attachments`.
+- `firmaCliente`, `firmaTecnico`.
+- `historial` completo.
+- `auditoria`.
+
+## Catálogo de servicios preparado
+
+El módulo incluye un catálogo de procedimientos preparados para:
+
+- Cambio de módulo
+- Cambio de batería
+- Cambio de pin de carga
+- Cambio de placa de carga
+- Cambio de micrófono
+- Cambio de auricular
+- Cambio de cámara
+- Cambio de tapa trasera
+- Cambio de vidrio
+- Microsoldadura
+- Software
+- Desbloqueo
+- Actualización
+- Formateo
+- Eliminación de cuenta Google
+- Eliminación de cuenta Apple
+- Recuperación de datos
+- Pasaje de datos de un celular a otro
+- Configuración de equipo nuevo
+- Diagnóstico
+- Limpieza interna
+- Mantenimiento preventivo
+- Reparación personalizada
+
+## Validación
+
+Se valida que la orden contenga un cliente, un equipo y un estado.
+Se revisan fechas, repuestos, fotos, videos, archivos adjuntos y firmas.
+Las reglas son implementadas en `lib/validators/repairValidator.ts`.
+
+## Servicios
+
+La capa de servicios soporta operaciones de dominio:
+
+- creación de orden con número automático
+- búsqueda por id y número
+- actualización y eliminación
+- historial, multimedia y adjuntos
+
+## Preparación para futuras integraciones
+
+El modelo incluye campos listos para integrar con:
+
+- inventario (`inventoryReservationId`)
+- caja (`cajaEntryId`)
+- ventas (`ventaId`)
+- WhatsApp (`whatsappMessages`)
+- inteligencia artificial (`aiRecommendations`)
+- auditoría (`auditoria`)
+
+## Automatizaciones futuras preparadas
+
+La arquitectura está preparada para extenderse con lógica de notificaciones y recordatorios:
+
+- aviso automático por WhatsApp cuando cambia el estado.
+- recordatorio cada 72 horas cuando la reparación espera aprobación.
+- recordatorio cada 72 horas cuando está esperando retiro.
+- recordatorio 72 horas antes de la fecha prometida de retiro.
+- historial completo de todos los mensajes enviados por WhatsApp.
+- IA para detectar demoras, recomendar prioridades y avisar cuando falten repuestos.
+
+## No conectado a base de datos
+
+El módulo no establece conexión con la base de datos ni modifica el dashboard.
+Está listo para ser integrado en una capa backend real en la siguiente etapa.
+
***
