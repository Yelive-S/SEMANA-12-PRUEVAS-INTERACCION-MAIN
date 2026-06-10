# Cuestionario de cierre resuelto

## Preguntas de selección múltiple

1. **B.** Un conjunto de pasos para verificar una funcionalidad.
2. **A.** Resultado esperado.
3. **B.** Para representar una situación real de interacción del usuario.
4. **B.** Fallido.
5. **A.** Consola.
6. **B.** Campos obligatorios, datos válidos, datos inválidos y mensajes.
7. **A.** Comprobar que los elementos respondan a acciones del usuario.
8. **B.** Para registrar hallazgos, soluciones y evidencias.

## Preguntas abiertas

9. **Error encontrado:** La validación de edad estaba incorrecta porque permitía registrar usuarios de 12 años, aunque la regla dice que la edad debe ser mayor o igual a 13. Lo detecté ejecutando el caso de prueba de edad mínima y revisando el código en `app.js`, donde el condicional decía `< 12`. Lo corregí cambiando la validación a `< 13` y agregando control cuando el campo está vacío.

10. **Caso de prueba más importante:** Considero más importante el caso CP-08, envío correcto del formulario, porque confirma que la inscripción funciona cuando el usuario escribe datos válidos. También es importante combinarlo con las pruebas de errores, porque así se verifica que la página acepta datos correctos y rechaza datos incorrectos antes de registrar la información.
