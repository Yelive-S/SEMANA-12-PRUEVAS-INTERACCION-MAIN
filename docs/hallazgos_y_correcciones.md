# Hallazgos y correcciones aplicadas

## Error 1: Validación de edad
- **Problema:** El código validaba `edad < 12`, pero la regla correcta era edad mayor o igual a 13.
- **Corrección:** Se cambió la condición para rechazar edad vacía o menor que 13.
- **Evidencia:** Al probar con edad 10, el formulario muestra error. Al probar con edad 13, permite enviar si los demás campos son válidos.

## Error 2: Validación de teléfono
- **Problema:** El código solo revisaba si el teléfono tenía menos de 10 caracteres, por eso permitía teléfonos de 11 o más dígitos.
- **Corrección:** Se usó la expresión regular `/^\d{10}$/` para exigir exactamente 10 dígitos numéricos.
- **Evidencia:** Los teléfonos `31545` y `31512345678` son rechazados, y `3151234567` es aceptado.

## Error 3: Botón limpiar
- **Problema:** El botón Limpiar borraba los campos, pero dejaba visibles errores y mensajes de resultado.
- **Corrección:** Se llamó la función `limpiarMensajes()` después de `formRegistro.reset()`.
- **Evidencia:** Después de generar errores y presionar Limpiar, desaparecen los mensajes y los campos quedan vacíos.

## Conclusión
La página fue probada con casos válidos e inválidos. Después de las correcciones, los botones, mensajes, formulario, validaciones y vista móvil cumplen con lo solicitado en la actividad.
