const modal = document.getElementById("modal");
const botonCerrarModal = document.getElementById("cerrarModal");
const resumenEvaluacion = document.getElementById("resumenEvaluacion");
const selectNota = document.getElementById("selectNota");
const mensajeNota = document.getElementById("mensajeNota");
const botonGuardarNota = document.getElementById("botonGuardarNota");

// Tarjeta del avistamiento que se está evaluando
let tarjetaEvaluada = null;

const mostrarMensajeNota = (mensaje, clase) => {
  mensajeNota.textContent = mensaje;
  mensajeNota.className = clase;
  mensajeNota.hidden = false;
};

const abrirModal = (tarjeta, avistamiento) => {
  tarjetaEvaluada = tarjeta;
  resumenEvaluacion.textContent = `${avistamiento.ave} - ${avistamiento.voluntario} (${avistamiento.dia})`;
  selectNota.value = "";
  mensajeNota.hidden = true;
  modal.style.display = "block";
};

const cerrarModal = () => {
  modal.style.display = "none";
  tarjetaEvaluada = null;
};

// Solo se aceptan números enteros entre 1 y 7 (el select entrega texto)
const validarNota = (nota) => /^[1-7]$/.test(nota);

const enviarNota = (tarjeta, nota) => {
  botonGuardarNota.disabled = true;

  fetch(`/notas/${tarjeta.dataset.avistamientoId}`, {
    method: "POST",
    body: JSON.stringify({ nota: Number(nota) }),
    cache: "no-cache",
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((response) => {
      return response.json().then((respuesta) => {
        return { ok: response.ok, respuesta: respuesta };
      });
    })
    .then((resultado) => {
      if (!resultado.ok) {
        mostrarMensajeNota(
          resultado.respuesta.mensaje || "No se pudo guardar la nota.",
          "mensajeErrorNota"
        );
        return;
      }
      // Actualiza el promedio en la tarjeta, sin recargar la página
      tarjeta.querySelector(".valorNota").textContent = resultado.respuesta.promedio;
      selectNota.value = "";
      mostrarMensajeNota(
        `Nota guardada. Nuevo promedio: ${resultado.respuesta.promedio}`,
        "mensajeExito"
      );
    })
    .catch((error) => {
      console.error("Error:", error);
      mostrarMensajeNota("No se pudo guardar la nota.", "mensajeErrorNota");
    })
    .finally(() => {
      botonGuardarNota.disabled = false;
    });
};

botonGuardarNota.addEventListener("click", () => {
  const nota = selectNota.value;

  if (!validarNota(nota)) {
    mostrarMensajeNota("Selecciona una nota entera entre 1 y 7.", "mensajeErrorNota");
    return;
  }

  enviarNota(tarjetaEvaluada, nota);
});

// Al hacer clic en la X, se cierra
botonCerrarModal.addEventListener("click", cerrarModal);

// Al hacer clic fuera del cuadro, se cierra
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    cerrarModal();
  }
});

// Con la tecla Escape, se cierra
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    cerrarModal();
  }
});