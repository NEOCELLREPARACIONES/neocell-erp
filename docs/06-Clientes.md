# Módulo Clientes
+
+El módulo Clientes está diseñado como un dominio profesional y escalable para NeoCell ERP.
+Su objetivo es gestionar datos de clientes, contactos, historiales y relaciones con equipos y reparaciones,
+sin crear interfaces visuales ni conectar base de datos en esta etapa.
+
+## Arquitectura del módulo
+
+- `types/clientModule.ts`: tipos centrales del dominio de clientes.
+- `lib/validators/clientValidator.ts`: esquemas de validación y reglas de integridad de datos.
+- `services/clientService.ts`: capa de servicios que abstrae operaciones de lectura/escritura.
+- `lib/clientModule.ts`: agregador del módulo para futuras APIs y puntos de integración.
+
+## Concepto de cliente
+
+Cada cliente incluye:
+
+- Datos personales y de empresa (`name`, `company`).
+- Contacto múltiple: `phones`, `emails`, `whatsapp`.
+- Dirección estructurada.
+- `notes` y `labels` para observaciones internas.
+- `equipos` asociados a reparaciones.
+- `historialReparaciones` y `historialCompras`.
+- `garantias` y `attachments`.
+- Auditoría de cambios (`audit`).
+- `status` de cliente: `Activo`, `Inactivo`, `Prospecto`.
+
+## Tipos principales
+
+- `ClientEntity`: entidad completa de cliente.
+- `ClientCreateInput`: datos requeridos para crear un cliente.
+- `ClientUpdateInput`: campos opcionales para actualizar.
+- `ClientPhone`, `ClientEmail`, `ClientAddress`, `ClientAttachment`, `ClientEquipment`, `RepairHistoryItem`, `PurchaseHistoryItem`, `WarrantyItem`, `AuditEntry`.
+
+### Datos personales y contactos
+
+- `primaryEmail` y `primaryPhone` son la referencia principal.
+- `phones` permite múltiples números y diferencia `whatsapp`.
+- `emails` permite varias direcciones secundarias.
+
+## Validación
+
+El módulo usa validadores en `lib/validators/clientValidator.ts`.
+Se validan:
+
+- Emails con formato básico.
+- Teléfonos con patrones de caracteres.
+- Campos obligatorios como `name`, `company`, `primaryEmail`, `primaryPhone` y `status`.
+- Dirección básica con calle y ciudad.
+
+Los resultados devuelven `valid: boolean` y `errors: string[]`.
+
+## Capa de servicios
+
+`services/clientService.ts` implementa:
+
+- `getAllClients()`
+- `getClientById(id)`
+- `createClient(input)`
+- `updateClient(id, updates)`
+- `deleteClient(id)`
+- `searchClients(query)`
+- `attachFileToClient(clientId, attachment)`
+ 
+Es una capa preparada para reemplazar el store en memoria con una DB real en el futuro.
+
+## Estructura preparada para futuras APIs
+
+`lib/clientModule.ts` exporta los servicios y validadores del módulo.
+Las futuras APIs pueden importarlos directamente y mapearlos a Route Handlers o controladores.
+
+## Consideraciones de diseño
+
+- Separación clara de dominio (tipos), validación y servicios.
+- No hay dependencias externas para validación por ahora.
+- No se modificó el dashboard ni se implementó UI.
+- No se conectó ninguna base de datos.
+
+## Seguimientos futuros
+
+- Añadir un repositorio de datos conectado a la BD con Prisma.
+- Crear endpoints REST/GraphQL para clientes.
+- Implementar paginación y filtros avanzados.
+- Añadir pruebas unitarias para validación y servicios.
+ 
***
