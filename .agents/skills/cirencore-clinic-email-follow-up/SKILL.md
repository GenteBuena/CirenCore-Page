---
name: cirencore-clinic-email-follow-up
description: Revisa Gmail y la base maestra de prospectos de clínicas de CirenCore para detectar seguimientos vencidos, redactar y enviar respuestas persuasivas en el hilo correcto, detenerse ante respuestas, rebotes o bajas, limitar la secuencia a tres seguimientos y cerrar prospectos sin respuesta con trazabilidad. Usar en campañas de seguimiento comercial de CirenCore; no usar para el primer correo frío ni para contactos sin envío inicial verificado.
---

# CirenCore Clinic Email Follow-up

## Resultado esperado

Convertir correos iniciales sin respuesta en conversaciones comerciales útiles, sin presionar ni repetir el mensaje original. Cada corrida revisa el estado real del hilo, ejecuta solo el siguiente seguimiento elegible y actualiza la base maestra.

## Fuentes canónicas

- Gmail conectado: autoridad para confirmar envíos, respuestas, rebotes, bajas y el mensaje más reciente del hilo.
- Hoja nativa `CirenCore | Base maestra de prospectos de clínicas en Panamá`, ID `1NnifcOB-iCSLa4-r-0Pb12pR_YCrstRlL4_AAYVAYSE`: autoridad para identidad, evidencia comercial, priorización y estado de la secuencia.

No sustituir estas fuentes por archivos históricos. Si Gmail o la hoja no están disponibles, no enviar; informar el bloqueo.

## Flujo de cada corrida

1. Leer [sequence-policy.md](references/sequence-policy.md) y [message-guidelines.md](references/message-guidelines.md).
2. Consultar la hoja y preseleccionar filas con un correo inicial registrado como enviado y un seguimiento vencido.
3. Para cada candidato, buscar en Gmail por el correo exacto y leer el hilo completo relevante. La hoja sola nunca autoriza un envío.
4. Excluir de inmediato si hay respuesta, conversación activa, rebote, baja, solicitud de no contacto, dirección ambigua, duplicado, identidad inconsistente o tres seguimientos ya enviados.
5. Validar la evidencia del ángulo. Usar solo hechos de la hoja o del hilo. Si una señal pública crítica tiene más de 30 días, verificarla en una fuente oficial disponible o elegir otra señal vigente; no inventar.
6. Redactar un solo mensaje para la etapa correspondiente. Responder dentro del mismo hilo mediante el identificador del mensaje más reciente y conservar el asunto de la conversación.
7. Revisar destinatario, clínica, evidencia, etapa, CTA, conteo y regla de detención antes de enviar.
8. En modo `enviar`, enviar como máximo 10 seguimientos individuales por corrida. Si hay más elegibles, priorizar Tier A, luego Tier B, y dejar el resto para la siguiente corrida.
9. Confirmar el resultado de Gmail antes de registrar el envío. No reintentar a ciegas.
10. Actualizar la hoja sin borrar filas ni historial y devolver un resumen de enviados, omitidos, cerrados y errores.

## Persuasión responsable

Aplicar esta secuencia lógica:

`señal verificable -> fricción u oportunidad plausible -> consecuencia prudente -> auditoría sin costo y sin compromiso -> CTA única`

Analizar el contexto de cada clínica y escoger un solo punto de dolor sustentado: claridad para solicitar una cita, continuidad entre canales, seguimiento de consultas, coordinación entre sedes o confianza de la experiencia digital. Presentarlo como oportunidad o hipótesis, no como diagnóstico interno.

No afirmar pérdidas de pacientes, falta de CRM, problemas financieros, volumen de consultas ni deficiencias internas sin evidencia. No usar miedo, culpa, urgencia falsa, resultados garantizados, halagos genéricos ni el mismo texto para todos.

## Escritura y ejecución

- Un destinatario por mensaje; nunca CC o BCC entre prospectos.
- Español natural de Panamá, tono consultivo y humano.
- Entre 40 y 110 palabras según la etapa.
- Máximo dos detalles personalizados y una sola CTA.
- Mencionar `sin costo y sin compromiso` como máximo una vez; no usar `gratis` o `gratuita` en el asunto.
- No adjuntar archivos ni añadir enlaces nuevos inesperados.
- No reenviar el correo inicial: responder en el hilo con valor nuevo.
- Usar la firma real configurada o proporcionada; no inventar datos de contacto.

## Registro mínimo

Reutilizar columnas equivalentes cuando existan. Si faltan, añadir sin sobrescribir datos:

- `Seguimientos enviados`: entero de 0 a 3.
- `Último seguimiento`: fecha y hora de Panamá.
- `Próximo seguimiento`: fecha de elegibilidad o vacío si la secuencia terminó.
- `Estado de secuencia`: `Pendiente de seguimiento`, `En seguimiento`, `Respondió`, `Rebotado`, `No contactar`, `Cierre pendiente` o `Descartado sin respuesta`.
- `Motivo de cierre`.
- `Fecha de cierre`.

Mantener también `Tipo de mensaje`, `Fecha de acción`, `Ángulo usado`, `CTA usada`, `Último contacto previo` y `Motivo de omisión/error` cuando existan. No guardar el cuerpo completo del correo salvo petición expresa.

## Criterio de éxito

Una corrida correcta envía únicamente mensajes vencidos y elegibles, nunca supera tres seguimientos por prospecto, se detiene ante cualquier señal de respuesta o exclusión, conserva evidencia y deja la hoja maestra reconciliada con Gmail.
