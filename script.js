// ===== Configuración =====
// Cambia este número por el tuyo: 57 (Colombia) + número, sin espacios ni +
const NUMERO_WHATSAPP = "573213368603";
const DESCUENTO_ANUAL = 0.2; // 20 %

// Convierte 150000 en "150.000"
function formatoPesos(valor) {
  return valor.toLocaleString("es-CO");
}

// ===================================================
// 1. Precio mensual / anual
// ===================================================
const interruptor = document.getElementById("cambiar-periodo");
const txtMensual = document.getElementById("txt-mensual");
const txtAnual = document.getElementById("txt-anual");
const precios = document.querySelectorAll(".precio");

function actualizarPrecios() {
  const anual = interruptor.checked;

  precios.forEach((precio) => {
    const mensual = Number(precio.dataset.mensual);
    const notaAnual = precio.nextElementSibling; // <p class="precio-anual">

    if (anual) {
      const conDescuento = Math.round(mensual * (1 - DESCUENTO_ANUAL));
      precio.innerHTML = `$${formatoPesos(conDescuento)} <span>COP / mes</span>`;
      notaAnual.textContent = `Pago anual: $${formatoPesos(conDescuento * 12)} COP`;
    } else {
      precio.innerHTML = `$${formatoPesos(mensual)} <span>COP / mes</span>`;
      notaAnual.textContent = "";
    }

    // Pequeña animación al cambiar
    precio.classList.remove("cambio");
    void precio.offsetWidth;
    precio.classList.add("cambio");
  });

  txtMensual.classList.toggle("activo", !anual);
  txtAnual.classList.toggle("activo", anual);
}

interruptor.addEventListener("change", actualizarPrecios);

// ===================================================
// 2. Calculadora de IMC
// ===================================================
const formImc = document.getElementById("form-imc");
const imcNumero = document.querySelector(".imc-numero");
const imcCategoria = document.querySelector(".imc-categoria");
const imcMarcador = document.getElementById("imc-marcador");

function categoriaImc(imc) {
  if (imc < 18.5) return { texto: "Bajo peso", color: "#38bdf8" };
  if (imc < 25) return { texto: "Peso saludable", color: "#22c55e" };
  if (imc < 30) return { texto: "Sobrepeso", color: "#ffb703" };
  return { texto: "Obesidad", color: "#ef4444" };
}

formImc.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const peso = parseFloat(document.getElementById("peso").value);
  const estaturaCm = parseFloat(document.getElementById("estatura").value);

  if (!peso || !estaturaCm || peso <= 0 || estaturaCm <= 0) {
    imcNumero.textContent = "--";
    imcCategoria.textContent = "Ingresa un peso y una estatura válidos";
    imcCategoria.style.color = "#ef4444";
    imcMarcador.style.opacity = 0;
    return;
  }

  const estaturaM = estaturaCm / 100;
  const imc = peso / (estaturaM * estaturaM);
  const categoria = categoriaImc(imc);

  imcNumero.textContent = imc.toFixed(1);
  imcNumero.style.color = categoria.color;
  imcCategoria.textContent = categoria.texto;
  imcCategoria.style.color = categoria.color;

  // Ubica el marcador en la barra (escala de 15 a 40)
  const porcentaje = Math.min(Math.max((imc - 15) / 25, 0), 1) * 100;
  imcMarcador.style.left = porcentaje + "%";
  imcMarcador.style.opacity = 1;
});

// ===================================================
// 3. Formulario de contacto -> WhatsApp
// ===================================================
const formContacto = document.getElementById("form-contacto");
const campoNombre = document.getElementById("nombre");
const campoTelefono = document.getElementById("telefono");
const campoPlan = document.getElementById("plan");
const campoObjetivo = document.getElementById("objetivo");

// Al presionar "Elegir" en un plan, se selecciona en el formulario
document.querySelectorAll(".elegir-plan").forEach((boton) => {
  boton.addEventListener("click", () => {
    campoPlan.value = boton.dataset.plan;
    mostrarError(campoPlan, "");
  });
});

function mostrarError(campo, mensaje) {
  const error = campo.parentElement.querySelector(".error");
  error.textContent = mensaje;
  campo.classList.toggle("invalido", mensaje !== "");
}

function validar() {
  let valido = true;
  const nombre = campoNombre.value.trim();
  const telefono = campoTelefono.value.replace(/\s/g, "");

  if (nombre.length < 3) {
    mostrarError(campoNombre, "Escribe tu nombre (mínimo 3 letras)");
    valido = false;
  } else {
    mostrarError(campoNombre, "");
  }

  if (!/^3\d{9}$/.test(telefono)) {
    mostrarError(campoTelefono, "Escribe un celular válido de 10 dígitos");
    valido = false;
  } else {
    mostrarError(campoTelefono, "");
  }

  if (campoPlan.value === "") {
    mostrarError(campoPlan, "Elige un plan");
    valido = false;
  } else {
    mostrarError(campoPlan, "");
  }

  if (campoObjetivo.value === "") {
    mostrarError(campoObjetivo, "Elige tu objetivo");
    valido = false;
  } else {
    mostrarError(campoObjetivo, "");
  }

  return valido;
}

formContacto.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!validar()) return;

  const periodo = interruptor.checked ? "anual" : "mensual";
  const mensaje =
    `Hola, soy ${campoNombre.value.trim()}. ` +
    `Me interesa el plan ${campoPlan.value} (pago ${periodo}). ` +
    `Mi objetivo es: ${campoObjetivo.value}. ` +
    `Mi número es ${campoTelefono.value.trim()}.`;

  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
});
