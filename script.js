const formulario = document.querySelector("form");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const nombre = document.querySelector("#nombre").value;
  const email = document.querySelector("#email").value;
  const telefono = document.querySelector("#telefono").value;
  const mensaje = document.querySelector("#mensaje");

  if (nombre === "") {
    mensaje.textContent = "El nombre es obligatorio.";
    return;
  }

  if (email === "") {
    mensaje.textContent = "El email es obligatorio.";
    return;
  } else if (email.includes("@") === false) {
    mensaje.textContent = "Error: El email debe contener @;";
  }

  mensaje.textContent = `Turno solicitado, ${nombre}. Teléfono: ${telefono} . Te confirmamos a ${email}.`;
  console.log("El formulario fue enviado");
});
