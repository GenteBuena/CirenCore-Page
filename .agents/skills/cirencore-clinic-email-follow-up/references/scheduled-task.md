# Tarea programada recomendada

## Nombre

`Seguimiento comercial CirenCore`

## Programación

- Frecuencia: diaria.
- Hora: 09:00.
- Zona horaria: `America/Panama`.
- Destino: tarea independiente en `Scheduled`.
- Proyecto: `CirenCore-Page`, modo local.

## Prompt durable

Usa `$cirencore-clinic-email-follow-up` y `$cirencore-clinic-email-outreach` para ejecutar la corrida diaria de seguimiento comercial de CirenCore en modo `enviar`. Revisa Gmail y la hoja maestra canónica antes de cualquier acción. Envía únicamente el siguiente seguimiento vencido a prospectos cuyo correo inicial esté confirmado, que no hayan respondido, no hayan rebotado, no hayan pedido baja y tengan menos de tres seguimientos. Responde en el hilo correcto, personaliza con evidencia, ofrece la auditoría breve sin costo y sin compromiso y usa una sola CTA. Máximo 10 envíos individuales por corrida. Después del tercer seguimiento no envíes más; tras el periodo de cierre, marca el prospecto como `Descartado sin respuesta` sin borrar su fila. Actualiza la hoja después de cada envío confirmado. Si Gmail y la hoja discrepan, no envíes y reporta el caso. Devuelve un resumen con enviados, omitidos, respondieron, rebotados, cerrados y errores.
