/* Ruta Fortaleza: comportamiento de la página promocional.
   Sin dependencias. No envía datos a ningún servidor. */

/* ====== DATOS QUE DEBE CAMBIAR ====== */
const NOMBRE_PRODUCTO = "Ruta Fortaleza";      // Nombre de trabajo del producto
const CORREO_VENTAS = "smailymarroquin@contasdhs.com";
const WHATSAPP_NUMERO = "50240503132";         // Código de país + número, sin signos
/* ==================================== */

(function () {
  "use strict";

  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Año del pie */
  const anio = document.getElementById("anio");
  if (anio) anio.textContent = String(new Date().getFullYear());

  /* Menú hamburguesa */
  const boton = document.getElementById("menu-boton");
  const menu = document.getElementById("menu");
  const consultaMovil = window.matchMedia("(max-width: 1020px)");

  function ponerMenu(abierto) {
    boton.setAttribute("aria-expanded", String(abierto));
    menu.classList.toggle("abierto", abierto);
  }

  if (boton && menu) {
    boton.addEventListener("click", function () {
      ponerMenu(boton.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) ponerMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && boton.getAttribute("aria-expanded") === "true") {
        ponerMenu(false);
        boton.focus();
      }
    });
    consultaMovil.addEventListener("change", function () { ponerMenu(false); });
  }

  /* Aparición al desplazarse */
  const elementos = document.querySelectorAll(".revelar");
  if (reducirMovimiento || !("IntersectionObserver" in window)) {
    elementos.forEach(function (el) { el.classList.add("visible"); });
  } else {
    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    elementos.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      observador.observe(el);
    });
  }

  /* Formulario de contacto */
  const form = document.getElementById("formulario");
  if (!form) return;

  const resultado = document.getElementById("resultado");
  const enlaceCorreo = document.getElementById("enlace-correo");
  const enlaceWhatsApp = document.getElementById("enlace-whatsapp");

  function valor(nombre) { return form.elements[nombre].value.trim(); }

  function ponerError(nombre, mensaje) {
    const campo = form.elements[nombre];
    const error = document.getElementById("error-" + nombre);
    campo.setAttribute("aria-invalid", mensaje ? "true" : "false");
    if (error) error.textContent = mensaje;
  }

  function validar() {
    const errores = {};
    if (valor("nombre").length < 2) errores.nombre = "Escriba su nombre.";
    if (valor("empresa").length < 2) errores.empresa = "Escriba el nombre de su empresa.";

    const digitos = valor("telefono").replace(/\D/g, "");
    if (!/^[\d\s+()-]+$/.test(valor("telefono")) || digitos.length < 8 || digitos.length > 15) {
      errores.telefono = "Escriba un teléfono válido de al menos 8 dígitos.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor("correo"))) {
      errores.correo = "Escriba un correo válido, por ejemplo nombre@empresa.com.";
    }
    const pilotos = valor("pilotos");
    if (pilotos !== "" && !/^\d{1,3}$/.test(pilotos)) {
      errores.pilotos = "Escriba un número entero entre 0 y 999.";
    }
    return errores;
  }

  function armarTexto() {
    const lineas = [
      "Hola, quiero solicitar una demostración de " + NOMBRE_PRODUCTO + ".",
      "",
      "Nombre: " + valor("nombre"),
      "Empresa: " + valor("empresa"),
      "Teléfono: " + valor("telefono"),
      "Correo: " + valor("correo")
    ];
    if (valor("pilotos") !== "") lineas.push("Número de pilotos: " + valor("pilotos"));
    if (valor("mensaje") !== "") lineas.push("", "Mensaje: " + valor("mensaje"));
    return lineas.join("\n");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const errores = validar();
    ["nombre", "empresa", "telefono", "correo", "pilotos"].forEach(function (n) {
      ponerError(n, errores[n] || "");
    });

    const primero = Object.keys(errores)[0];
    if (primero) {
      resultado.hidden = true;
      form.elements[primero].focus();
      return;
    }

    const texto = armarTexto();
    const asunto = "Solicitud de demostración de " + NOMBRE_PRODUCTO;
    enlaceCorreo.href = "mailto:" + CORREO_VENTAS +
      "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(texto);
    enlaceWhatsApp.href = "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(texto);
    resultado.hidden = false;
    resultado.focus();
    resultado.scrollIntoView({ behavior: reducirMovimiento ? "auto" : "smooth", block: "nearest" });
  });

  form.addEventListener("input", function (e) {
    if (e.target.name && document.getElementById("error-" + e.target.name)) {
      ponerError(e.target.name, "");
    }
  });
})();
