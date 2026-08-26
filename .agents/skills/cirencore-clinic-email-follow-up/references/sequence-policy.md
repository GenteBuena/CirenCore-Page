# Política de secuencia

## Calendario

La tarea diaria revisa quién está vencido; no envía a todos los prospectos cada día. Contar días hábiles de lunes a viernes en `America/Panama` y omitir festivos solo cuando exista una fuente confiable disponible.

| Etapa | Elegible desde | Objetivo |
| --- | --- | --- |
| Seguimiento 1 | 4 días hábiles después del correo inicial | Reabrir la conversación con una observación útil y ofrecer la auditoría. |
| Seguimiento 2 | 6 días hábiles después del seguimiento 1 | Añadir una consecuencia u oportunidad distinta y reducir la fricción de la respuesta. |
| Seguimiento 3 | 8 días hábiles después del seguimiento 2 | Cerrar el ciclo con respeto y una última CTA sencilla. |
| Cierre | 7 días hábiles después del seguimiento 3 | Marcar `Descartado sin respuesta`; no volver a contactar en esta campaña. |

Después de enviar el seguimiento 3, usar `Cierre pendiente` y registrar la fecha de cierre prevista. No enviar un cuarto mensaje. Si llega una respuesta antes o después del cierre, reconciliar el estado como `Respondió` y sacar al contacto de cualquier secuencia automática.

## Elegibilidad

Enviar solo cuando todas estas condiciones se cumplen:

- El correo inicial consta como enviado en Gmail y en la hoja.
- El destinatario coincide con la clínica y con un correo empresarial público de confianza alta o media.
- La fecha de la siguiente etapa ya venció.
- Gmail no contiene respuesta del destinatario posterior al último envío.
- No existe rebote permanente o temporal pendiente de resolución.
- No existe rechazo, baja, solicitud de no contacto o conversación activa.
- El conteo registrado y el conteo reconstruido desde Gmail coinciden y son menores que tres.
- Hay una señal verificable para personalizar sin inventar.

Si Gmail y la hoja discrepan, no enviar. Corregir el estado con evidencia clara o registrar el caso como error para revisión.

## Detección de detenciones

Tratar como rebote mensajes automáticos de entrega fallida asociados al destinatario o al mensaje, por ejemplo remitentes de subsistemas de correo y asuntos equivalentes a `Delivery Status Notification`, `Undeliverable` o `Mail delivery failed`. Leer el contenido necesario para confirmar que el rebote corresponde al prospecto; no excluir por coincidencias vagas.

Tratar como respuesta cualquier mensaje entrante de la organización o del destinatario posterior al último envío, incluso si la respuesta es breve o deriva a otra persona. No enviar un seguimiento frío cuando ya existe conversación.

## Actualización atómica

1. Enviar un solo correo.
2. Confirmar que Gmail devolvió éxito y el hilo esperado.
3. Incrementar `Seguimientos enviados` en uno.
4. Registrar la etapa, hora, ángulo y CTA.
5. Calcular el próximo vencimiento o el cierre pendiente.

Si falla el registro después de un envío confirmado, no repetir el correo. Marcar el caso para reconciliación manual en el resumen de la corrida.
