/**
 * Inicializador de datos semilla para el proyecto NeoCell ERP.
 *
 * Este archivo prepara los datos iniciales solicitados en un formato profesional
 * para una futura ejecución de seed. No realiza ninguna inserción en la base de datos
 * ni depende de `@prisma/client` para mantenerlo compatible con el estado actual.
 */

type SeedItem = {
  key: string
  label: string
  description?: string
}

export const roles: SeedItem[] = [
  { key: "ADMINISTRADOR", label: "Administrador", description: "Acceso completo al sistema." },
  { key: "DUEÑO", label: "Dueño", description: "Propietario del negocio con permisos totales." },
  { key: "TECNICO", label: "Técnico", description: "Usuario a cargo de diagnósticos y reparaciones." },
  { key: "VENDEDOR", label: "Vendedor", description: "Usuario encargado de ventas y atención comercial." },
  { key: "CAJERO", label: "Cajero", description: "Usuario encargado de gestionar caja y pagos." },
]

export const repairStatuses: SeedItem[] = [
  { key: "RECIBIDO", label: "Recibido" },
  { key: "EN_DIAGNOSTICO", label: "En diagnóstico" },
  { key: "ESPERANDO_APROBACION", label: "Esperando aprobación" },
  { key: "APROBADO", label: "Aprobado" },
  { key: "ESPERANDO_REPUESTO", label: "Esperando repuesto" },
  { key: "EN_REPARACION", label: "En reparación" },
  { key: "CONTROL_CALIDAD", label: "Control de calidad" },
  { key: "LISTO_PARA_RETIRAR", label: "Listo para retirar" },
  { key: "ENTREGADO", label: "Entregado" },
  { key: "CANCELADO", label: "Cancelado" },
]

export const repairPriorities: SeedItem[] = [
  { key: "BAJA", label: "Baja" },
  { key: "NORMAL", label: "Normal" },
  { key: "ALTA", label: "Alta" },
  { key: "URGENTE", label: "Urgente" },
]

export const paymentMethods: SeedItem[] = [
  { key: "EFECTIVO", label: "Efectivo" },
  { key: "TRANSFERENCIA", label: "Transferencia" },
  { key: "DEBITO", label: "Débito" },
  { key: "CREDITO", label: "Crédito" },
  { key: "FASCRED", label: "FasCred" },
  { key: "CRIPTOMONEDAS", label: "Criptomonedas" },
  { key: "PAGO_PENDIENTE", label: "Pago pendiente" },
]

export const productCategories: SeedItem[] = [
  { key: "PANTALLAS", label: "Pantallas" },
  { key: "BATERIAS", label: "Baterías" },
  { key: "PINES_DE_CARGA", label: "Pines de carga" },
  { key: "PLACAS", label: "Placas" },
  { key: "CAMARAS", label: "Cámaras" },
  { key: "MICROFONOS", label: "Micrófonos" },
  { key: "AURICULARES", label: "Auriculares" },
  { key: "PARLANTES", label: "Parlantes" },
  { key: "FLEX", label: "Flex" },
  { key: "HERRAMIENTAS", label: "Herramientas" },
  { key: "ACCESORIOS", label: "Accesorios" },
  { key: "CABLES", label: "Cables" },
  { key: "CARGADORES", label: "Cargadores" },
  { key: "FUNDAS", label: "Fundas" },
  { key: "VIDRIOS_TEMPLADOS", label: "Vidrios templados" },
]

export const repairTypes: SeedItem[] = [
  { key: "CAMBIO_DE_MODULO", label: "Cambio de módulo" },
  { key: "CAMBIO_DE_BATERIA", label: "Cambio de batería" },
  { key: "CAMBIO_DE_PIN_DE_CARGA", label: "Cambio de pin de carga" },
  { key: "CAMBIO_DE_PLACA_DE_CARGA", label: "Cambio de placa de carga" },
  { key: "CAMBIO_DE_MICROFONO", label: "Cambio de micrófono" },
  { key: "CAMBIO_DE_AURICULAR", label: "Cambio de auricular" },
  { key: "CAMBIO_DE_CAMARA", label: "Cambio de cámara" },
  { key: "CAMBIO_DE_TAPA_TRASERA", label: "Cambio de tapa trasera" },
  { key: "CAMBIO_DE_VIDRIO", label: "Cambio de vidrio" },
  { key: "MICROSOLDADURA", label: "Microsoldadura" },
  { key: "SOFTWARE", label: "Software" },
  { key: "DESBLOQUEO", label: "Desbloqueo" },
  { key: "ACTUALIZACION", label: "Actualización" },
  { key: "FORMATEO", label: "Formateo" },
  { key: "ELIMINACION_DE_CUENTA_GOOGLE", label: "Eliminación de cuenta Google" },
  { key: "ELIMINACION_DE_CUENTA_APPLE", label: "Eliminación de cuenta Apple" },
  { key: "RECUPERACION_DE_DATOS", label: "Recuperación de datos" },
  { key: "PASAJE_DE_DATOS", label: "Pasa de datos" },
  { key: "CONFIGURACION_DE_EQUIPO_NUEVO", label: "Configuración de equipo nuevo" },
  { key: "DIAGNOSTICO", label: "Diagnóstico" },
  { key: "LIMPIEZA_INTERNA", label: "Limpieza interna" },
  { key: "MANTENIMIENTO_PREVENTIVO", label: "Mantenimiento preventivo" },
  { key: "REPARACION_PERSONALIZADA", label: "Reparación personalizada" },
]

export const initialSeedData = {
  roles,
  repairStatuses,
  repairPriorities,
  paymentMethods,
  productCategories,
  repairTypes,
}

export function getInitialSeedData() {
  return initialSeedData
}
