const formBuscador = document.getElementById("formBuscador");
const inputBusqueda = document.getElementById("inputBusqueda");
const mensajeBusqueda = document.getElementById("mensajeBusqueda");
const contenedorTarjetas = document.getElementById("contTarjetasListado");

// Devuelve el valor con cada coincidencia envuelta en <mark>
const resaltarTexto = (valor, texto) => {
  const fragmento = document.createDocumentFragment();
  const valorMinuscula = valor.toLowerCase();
  const textoMinuscula = texto.toLowerCase();

  let inicio = 0;
  let indice = valorMinuscula.indexOf(textoMinuscula, inicio);

  while (indice !== -1) {
    fragmento.appendChild(document.createTextNode(valor.slice(inicio, indice)));

    const marca = document.createElement("mark");
    marca.textContent = valor.slice(indice, indice + texto.length);
    fragmento.appendChild(marca);

    inicio = indice + texto.length;
    indice = valorMinuscula.indexOf(textoMinuscula, inicio);
  }

  fragmento.appendChild(document.createTextNode(valor.slice(inicio)));
  return fragmento;
};

const crearTarjeta = (avistamiento, texto) => {
  const tarjeta = document.createElement("div");
  tarjeta.className = "tarjetaListado";
  tarjeta.dataset.avistamientoId = avistamiento.id;

  const info = document.createElement("div");
  info.className = "infoTarjetaListado";

  // El tercer valor indica si el campo participa de la búsqueda
  const campos = [
    ["Voluntario", avistamiento.voluntario, true],
    ["Día", avistamiento.dia, false],
    ["Ave", avistamiento.ave, true],
    ["Comuna", avistamiento.comuna, true],
  ];

  for (const [etiqueta, valor, resaltar] of campos) {
    const parrafo = document.createElement("p");

    const negrita = document.createElement("strong");
    negrita.textContent = `${etiqueta}: `;

    parrafo.appendChild(negrita);
    if (resaltar) {
      parrafo.appendChild(resaltarTexto(valor, texto));
    } else {
      parrafo.appendChild(document.createTextNode(valor));
    }
    info.appendChild(parrafo);
  }

  const contenedorNota = document.createElement("div");
  contenedorNota.className = "notaTarjeta";

  const parrafoNota = document.createElement("p");

  const etiquetaNota = document.createElement("strong");
  etiquetaNota.textContent = "Nota: ";

  const valorNota = document.createElement("span");
  valorNota.className = "valorNota";
  valorNota.textContent = avistamiento.nota;

  parrafoNota.appendChild(etiquetaNota);
  parrafoNota.appendChild(valorNota);

  const botonEvaluar = document.createElement("button");
  botonEvaluar.type = "button";
  botonEvaluar.className = "botonPagina botonEvaluar";
  botonEvaluar.textContent = "Evaluar";
  botonEvaluar.addEventListener("click", () => abrirModal(tarjeta, avistamiento));

  contenedorNota.appendChild(parrafoNota);
  contenedorNota.appendChild(botonEvaluar);

  tarjeta.appendChild(info);
  tarjeta.appendChild(contenedorNota);
  return tarjeta;
};

const mostrarAvistamientos = (avistamientos, texto) => {
  contenedorTarjetas.innerHTML = "";
  mensajeBusqueda.hidden = true;

  if (avistamientos.length === 0 && texto !== "") {
    mensajeBusqueda.textContent = `No se encontraron avistamientos que coincidan con "${texto}".`;
    mensajeBusqueda.hidden = false;
    return;
  }

  for (const avistamiento of avistamientos) {
    contenedorTarjetas.appendChild(crearTarjeta(avistamiento, texto));
  }
};

const buscarAvistamientos = () => {
  const texto = inputBusqueda.value.trim();

  if (texto === "") {
    mostrarAvistamientos([], "");
    return;
  }

  fetch(`/datos-avistamientos/${encodeURIComponent(texto)}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then((respuesta) => {
      // Si el usuario siguió escribiendo, esta respuesta ya está vieja
      if (texto !== inputBusqueda.value.trim()) return;
      mostrarAvistamientos(respuesta.data, texto);
    })
    .catch((error) => {
      console.error("Error:", error);
      contenedorTarjetas.innerHTML = "";
      mensajeBusqueda.textContent = "No se pudo realizar la búsqueda. Intenta nuevamente.";
      mensajeBusqueda.hidden = false;
    });
};

inputBusqueda.addEventListener("input", buscarAvistamientos);

// Con un solo input, Enter enviaría el formulario y recargaría la página
formBuscador.addEventListener("submit", (event) => {
  event.preventDefault();
});