/*
  Semana 12 - Pruebas de interacción

  Reglas esperadas:
  1. El nombre no debe estar vacío.
  2. La edad debe ser mayor o igual a 13.
  3. El teléfono debe tener exactamente 10 dígitos.
  4. El usuario debe seleccionar un taller.
  5. El botón limpiar debe borrar campos y mensajes.
*/

const btnBienvenida = document.querySelector("#btnBienvenida");
const mensajeBienvenida = document.querySelector("#mensajeBienvenida");
const formRegistro = document.querySelector("#formRegistro");
const btnLimpiar = document.querySelector("#btnLimpiar");

const nombre = document.querySelector("#nombre");
const edad = document.querySelector("#edad");
const telefono = document.querySelector("#telefono");
const taller = document.querySelector("#taller");

const errorNombre = document.querySelector("#errorNombre");
const errorEdad = document.querySelector("#errorEdad");
const errorTelefono = document.querySelector("#errorTelefono");
const errorTaller = document.querySelector("#errorTaller");
const resultadoFormulario = document.querySelector("#resultadoFormulario");

btnBienvenida.addEventListener("click", function () {
  mensajeBienvenida.textContent =
    "Bienvenido. Ahora prueba cada interacción y registra tus hallazgos.";
});

formRegistro.addEventListener("submit", function (evento) {
  evento.preventDefault();

  limpiarMensajes();

  let formularioValido = true;
  const edadNumero = Number(edad.value);
  const telefonoLimpio = telefono.value.trim();

  if (nombre.value.trim() === "") {
    errorNombre.textContent = "El nombre es obligatorio.";
    formularioValido = false;
  }

  if (edad.value.trim() === "" || edadNumero < 13) {
    errorEdad.textContent = "La edad debe ser mayor o igual a 13 años.";
    formularioValido = false;
  }

  if (!/^\d{10}$/.test(telefonoLimpio)) {
    errorTelefono.textContent = "El teléfono debe tener exactamente 10 dígitos.";
    formularioValido = false;
  }

  if (taller.value === "") {
    errorTaller.textContent = "Debes seleccionar un taller.";
    formularioValido = false;
  }

  if (formularioValido) {
    resultadoFormulario.textContent =
      `Inscripción registrada para ${nombre.value.trim()} en el taller seleccionado.`;
    resultadoFormulario.className = "resultado ok";
  } else {
    resultadoFormulario.textContent =
      "Revisa los campos marcados antes de enviar.";
    resultadoFormulario.className = "resultado alerta";
  }
});

btnLimpiar.addEventListener("click", function () {
  formRegistro.reset();
  limpiarMensajes();
});

function limpiarMensajes() {
  errorNombre.textContent = "";
  errorEdad.textContent = "";
  errorTelefono.textContent = "";
  errorTaller.textContent = "";
  resultadoFormulario.textContent = "";
  resultadoFormulario.className = "resultado";
}
