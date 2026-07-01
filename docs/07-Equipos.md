# Módulo Equipos
+
+Este módulo define la arquitectura del dominio Equipos para NeoCell ERP.
+Incluye tipos, validadores, servicios y preparación para futuras APIs.
+
+## Objetivo
+
+Gestionar equipos de clientes con información técnica, seguimiento de reparaciones, historial y auditoría,
+sin crear interfaces visuales ni conectar bases de datos en esta etapa.
+
+## Estructura del módulo
+
+- `types/equipmentModule.ts`: definiciones de tipos y entidades.
+- `lib/validators/equipmentValidator.ts`: validación de entradas para creación y actualización.
+- `services/equipmentService.ts`: lógica de negocio y acceso de datos placeholder.
+- `lib/equipmentModule.ts`: exportador del módulo para futuras APIs.
+
+## Campos soportados por equipo
+
+- `clienteId` (propietario del equipo)
+- `marca`, `modelo`, `imei`, `serialNumber`
+- `color`, `capacidad`
+- `estadoFisico`, `estadoFuncional`
+- `codigoInterno`, `codigoQR`, `codigoBarras`
+- `fechaIngreso`, `fechaEntrega`
+- `fotos` y `accesorios`
+- `passwordProtected` y `passwordHint`
+- `cuentaGoogle`, `cuentaApple`
+- `observaciones`
+- `garantia`
+- `historial`
+- `auditoria`
+- `reparaciones` asociadas por id para vincular reparaciones futuras.
+
+## Relaciones y preparación para reparación
+
+El campo `reparaciones` dentro de `EquipmentEntity` es un arreglo de identificadores de reparaciones.
+Esto permite luego asociar una reparación con un equipo en el dominio de reparación sin necesidad de
+conectar la base de datos todavía.
+
+## Validación
+
+Validadores disponibles:
+
+- `validateEquipmentCreateInput(input)`
+- `validateEquipmentUpdateInput(input)`
+
+Reglas principales:
+
+- `clienteId` y `fechaIngreso` son obligatorios.
+- `imei` debe ser válido si está presente.
+- `serialNumber` solo acepta caracteres alfanuméricos y guiones.
+- `fotos`, `accesorios` y `garantia` son validados con reglas específicas.
+
+## Servicios
+
+La capa de servicios implementa operaciones de dominio:
+
+- `getAllEquipment()`
+- `getEquipmentById(id)`
+- `createEquipment(input)`
+- `updateEquipment(id, updates)`
+- `deleteEquipment(id)`
+- `attachPhotoToEquipment(id, photo)`
+- `addHistoryEntry(id, history)`
+
+Estas funciones actúan sobre un store en memoria y están preparadas para ser
+reemplazadas por una capa de datos real con Prisma o similar.
+
+## Futuras APIs
+
+`lib/equipmentModule.ts` exporta el módulo completo para ser consumido
+por rutas API o handlers del server en etapas posteriores.
+
+## Consideraciones de diseño
+
+- Separación limpia entre tipos, validación y servicios.
+- Preparación para asociar reparaciones a equipos.
+- Campos protegidos: `passwordProtected` y `passwordHint` se mantienen en la entidad,
+  pero la gestión de la contraseña encriptada debe implementarse en futuras capas de seguridad.
+
+## No conectado a base de datos
+
+El módulo no establece ninguna conexión a la base de datos y no modifica el dashboard.
+Está listo para extenderse cuando se configure el backend de persistencia.
+
***
