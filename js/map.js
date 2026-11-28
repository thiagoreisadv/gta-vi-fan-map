// Inicialização do Leaflet, carregamento da arte base (SVG) e renderização
// dos marcadores. Toda conversão de coordenadas passa por js/coords.js.
const MapModule = (() => {
  let map = null;
  let markersLayer = null;
  const markersById = {};
  let onToggle = null; // (id, campo) => void, chamado pelos botões do cartão

  function mostrarErroMapa(mensagem) {
    const erroEl = document.getElementById("map-error");
    const msgEl = document.getElementById("map-error-msg");
    if (msgEl) msgEl.textContent = mensagem;
    if (erroEl) erroEl.classList.add("visivel");
  }

  function esconderErroMapa() {
    const erroEl = document.getElementById("map-error");
    if (erroEl) erroEl.classList.remove("visivel");
  }

  async function carregarArteBase() {
    let resposta;
    try {
      resposta = await fetch("assets/map-base.svg");
    } catch (erroRede) {
      throw new Error(
        "Não foi possível buscar assets/map-base.svg. Se você abriu o arquivo index.html " +
          "diretamente (endereço começando com file://), o navegador bloqueia esse carregamento. " +
          "Rode um servidor local, por exemplo: python -m http.server 8000, e acesse " +
          "http://localhost:8000."
      );
    }
    if (!resposta.ok) {
      throw new Error(
        `Falha ao carregar assets/map-base.svg (status ${resposta.status}). Verifique se o arquivo existe nessa pasta.`
      );
    }
    const texto = await resposta.text();
    const doc = new DOMParser().parseFromString(texto, "image/svg+xml");
    const svgEl = doc.documentElement;
    if (!svgEl || svgEl.nodeName.toLowerCase() !== "svg") {
      throw new Error("O arquivo assets/map-base.svg não parece ser um SVG válido.");
    }
    return svgEl;
  }

  function criarIconeMarcador(local, estado) {
    const categoria = CATEGORIES[local.category] || { color: "#2dd4ff", icon: "?" };
    const classes = ["marker-icon"];
    if (estado.favorito) classes.push("favorito");
    if (estado.visitado) classes.push("visitado");
    return L.divIcon({
      className: "",
      html: `<div class="${classes.join(" ")}" style="--cat-color:${categoria.color}">${categoria.icon}</div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13],
      popupAnchor: [0, -14],
    });
  }

  function montarCartaoHtml(local) {
    const categoria = CATEGORIES[local.category] || { label: local.category, color: "#2dd4ff" };
    const estado = Storage.getEstado(local.id);
    return `
      <div class="card" data-id="${local.id}">
        <div class="card__header">
          <span class="card__cat" style="background:${categoria.color}"></span>
          <h3 class="card__title">${local.name}</h3>
        </div>
        <p class="card__meta">${categoria.label} • ${local.region}</p>
        <p class="card__desc">${local.description}</p>
        <div class="card__actions">
          <button type="button" data-acao="favorito" class="${estado.favorito ? "ativo" : ""}">
            ${estado.favorito ? "★ Favorito" : "☆ Favoritar"}
          </button>
          <button type="button" data-acao="visitado" class="${estado.visitado ? "ativo" : ""}">
            ${estado.visitado ? "✓ Visitado" : "Marcar visitado"}
          </button>
        </div>
      </div>
    `;
  }

  function atualizarMarcador(id, local) {
    const entrada = markersById[id];
    if (!entrada) return;
    const estado = Storage.getEstado(id);
    entrada.marker.setIcon(criarIconeMarcador(local, estado));
  }

  function renderMarkers(locations) {
    if (!markersLayer) return;
    markersLayer.clearLayers();
    for (const key of Object.keys(markersById)) delete markersById[key];

    locations.forEach((local) => {
      const estado = Storage.getEstado(local.id);
      const marker = L.marker(pointToLatLng({ x: local.x, y: local.y }), {
        icon: criarIconeMarcador(local, estado),
      });
      marker.bindPopup(montarCartaoHtml(local), { closeButton: true, maxWidth: 260 });
      marker.on("popupopen", (evento) => {
        const el = evento.popup.getElement();
        if (!el) return;
        el.querySelectorAll("[data-acao]").forEach((botao) => {
          botao.addEventListener("click", () => {
            const campo = botao.getAttribute("data-acao");
            Storage.alternar(local.id, campo);
            if (typeof onToggle === "function") onToggle(local.id, campo);
          });
        });
      });
      marker.addTo(markersLayer);
      markersById[local.id] = { marker, local };
    });
  }

  function abrirLocal(id) {
    const entrada = markersById[id];
    if (!entrada || !map) return;
    const alvo = pointToLatLng({ x: entrada.local.x, y: entrada.local.y });
    map.setView(alvo, Math.max(map.getZoom(), -1), { animate: true });
    entrada.marker.openPopup();
  }

  function invalidateSize() {
    if (map) map.invalidateSize();
  }

  function init(options) {
    onToggle = (options && options.onToggle) || null;

    map = L.map("map", {
      crs: L.CRS.Simple,
      minZoom: -2,
      maxZoom: 3,
      zoomSnap: 0.5,
      attributionControl: true,
    });
    map.attributionControl.setPrefix("Mapa ilustrativo de fãs");

    const bounds = getMapBounds();
    map.setView(bounds.getCenter(), -1);
    map.setMaxBounds(bounds.pad(0.25));

    markersLayer = L.layerGroup().addTo(map);

    carregarArteBase()
      .then((svgEl) => {
        svgEl.setAttribute("width", MAP_SIZE.width);
        svgEl.setAttribute("height", MAP_SIZE.height);
        L.svgOverlay(svgEl, bounds, { interactive: false }).addTo(map);
        map.fitBounds(bounds, { animate: false });
        esconderErroMapa();
      })
      .catch((erro) => {
        console.error(erro);
        mostrarErroMapa(erro.message);
      });

    return map;
  }

  return { init, renderMarkers, abrirLocal, atualizarMarcador, invalidateSize };
})();
