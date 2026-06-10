# Evidencias de ejecución

Este documento registra las evidencias usadas para comprobar el funcionamiento de la página web después de ejecutar los casos de prueba.

## Capturas guardadas

- `docs/evidencias/Captura de pantalla 2026-05-28 082604.png`
- `docs/evidencias/Captura de pantalla 2026-05-28 082641.png`
- `docs/evidencias/Captura de pantalla 2026-05-28 083000.png`
- `docs/evidencias/Captura de pantalla 2026-05-28 090829.png`
- `docs/Captura de pantalla 2026-05-28 082604.png`
- `docs/image.png`

## Pruebas documentadas

| Evidencia | Qué se verificó | Resultado |
|---|---|---|
| Botón de bienvenida | Al hacer clic en "Mostrar bienvenida" aparece un mensaje en pantalla. | Aprobado |
| Formulario con nombre vacío | El sistema muestra el error "El nombre es obligatorio.". | Aprobado |
| Edad menor a 13 años | El sistema rechaza el registro y muestra el mensaje de edad mínima. | Aprobado |
| Teléfono inválido | El sistema exige exactamente 10 dígitos numéricos. | Aprobado |
| Envío correcto | Con datos válidos se muestra confirmación de inscripción. | Aprobado |
| Botón limpiar | Borra campos, errores y mensajes del formulario. | Aprobado |
| Vista móvil | La página se adapta y permite usar el formulario en pantalla pequeña. | Aprobado |

## Conclusión

Las evidencias muestran que se probaron las funciones principales de la página: navegación, botones, formulario, validaciones, mensajes y vista móvil. Los errores encontrados fueron corregidos en `src/app.js` y se volvieron a comprobar con los casos de prueba.
