# Módulo Caja

Arquitectura para gestionar la operación financiera diaria de NeoCell sin UI ni persistencia real.

## Objetivo

Administrar apertura y cierre de caja, arqueos, movimientos, préstamos y auditoría.

## Estructura del módulo

- `types/cajaModule.ts`: tipos de dominio para caja, movimientos, préstamos y horarios de atención.
- `lib/validators/cajaValidator.ts`: validaciones para apertura, cierre, movimientos y préstamos.
- `services/cajaService.ts`: servicio placeholder que gestiona sesiones, movimientos y préstamos en memoria.
- `lib/cajaModule.ts`: exportador para futuras APIs.

## Funcionalidades principales

- Apertura automática de caja.
- Cierre de caja con saldo final.
- Arqueo de caja.
- Saldo inicial y saldo final.
- Registro de ingresos y egresos.
- Gastos.
- Ventas, compras, devoluciones y ajustes.
- Observaciones y responsable de usuario.
- Auditoría de cada sesión, movimiento y préstamo.

## Métodos de pago soportados

- Efectivo
- Transferencia
- Débito
- Crédito
- FasCred
- Criptomonedas

## Módulo de préstamos

Soporta:

- préstamos a David, NeoCell u otros.
- fecha de préstamo y devolución.
- estado de préstamo.
- observaciones.
- marcado automático como cancelado al devolver.

## Inteligencia Artificial preparada para

- recomendar qué gastos pagar primero.
- avisar sobre vencimientos.
- detectar gastos elevados.
- analizar flujo de caja.
- recomendar compras según liquidez.

## Horarios de caja automáticos

- Lunes a viernes: 08:30–12:30, 16:30–20:30.
- Sábados: 08:30–12:30, 17:00–20:30.

## Validaciones

Se verifican:

- fechas válidas.
- montos positivos.
- usuario responsable.
- movimientos con tipo y método de pago.
- cierre de caja con saldo final.
- préstamos con fecha correcta y estado.

## Preparación para futuras APIs

- `lib/cajaModule.ts` exporta servicios y validadores.
- el servicio en memoria puede sustituirse por una capa real de datos.
- los tipos disponen de estructuras limpias para integraciones externas.

## No conectado a base de datos

El módulo no altera el dashboard ni utiliza persistencia real.
Está diseñado para una próxima integración con una base de datos y rutas API.
