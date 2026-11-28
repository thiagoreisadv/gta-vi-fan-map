// Ponto de entrada: liga dados, filtros, busca e mapa à interface.
(function () {
  const BREAKPOINT_MOBILE = 768;

  const el = {
    sidebar: document.getElementById("sidebar"),
    sidebarHandle: document.getElementById("sidebar-handle"),
    searchInput: document.getElementById("search-input"),
    btnClearSearch: document.getElementById("btn-clear-search"),
    categoryFilters: document.getElementById("category-filters"),
    statusTabs: document.getElementById("status-tabs"),
    btnClearFilters: document.getElementById("btn-clear-filters"),
    locationList: document.getElementById("location-list"),
    resultsCount: document.getElementById("results-count"),
  };

  function localPorId(id) {
    return LOCATIONS.find((item) => item.id === id);
  }

  function isMobile() {
    return window.innerWidth <= BREAKPOINT_MOBILE;
  }

  function fecharPainelMobile() {
    if (!isMobile()) return;
    el.sidebar.classList.remove("aberta");
    window.setTimeout(() => MapModule.invalidateSize(), 260);
  }

  function getLocaisVisiveis() {
    return Search.aplicar(Filters.aplicar(LOCATIONS));
  }

  function renderListaCategorias() {
    el.categoryFilters.innerHTML = "";
    CATEGORY_ORDER.forEach((categoriaId) => {
      const categoria = CATEGORIES[categoriaId];
      const label = document.createElement("label");
      label.style.setProperty("--cat-color", categoria.color);

      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = categoriaId;
      input.addEventListener("change", () => {
        Filters.alternarCategoria(categoriaId);
        label.classList.toggle("marcada", input.checked);
        renderTudo();
      });

      const dot = document.createElement("span");
      dot.className = "cat-dot";
      dot.style.background = categoria.color;

      label.appendChild(input);
      label.appendChild(dot);
      label.appendChild(document.createTextNode(categoria.label));
      el.categoryFilters.appendChild(label);
    });
  }

  function sincronizarCheckboxesCategorias() {
    el.categoryFilters.querySelectorAll("input[type=checkbox]").forEach((input) => {
      const marcado = Filters.state.categorias.has(input.value);
      input.checked = marcado;
      input.parentElement.classList.toggle("marcada", marcado);
    });
  }

  function renderStatusTabs() {
    const opcoes = [
      { valor: "todos", label: "Todos" },
      { valor: "favoritos", label: "Favoritos" },
      { valor: "pendentes", label: "Pendentes" },
    ];
    el.statusTabs.innerHTML = "";
    opcoes.forEach((opcao) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.textContent = opcao.label;
      botao.dataset.valor = opcao.valor;
      botao.addEventListener("click", () => {
        Filters.definirStatus(opcao.valor);
        sincronizarStatusTabs();
        renderTudo();
      });
      el.statusTabs.appendChild(botao);
    });
    sincronizarStatusTabs();
  }

  function sincronizarStatusTabs() {
    el.statusTabs.querySelectorAll("button").forEach((botao) => {
      botao.classList.toggle("ativo", botao.dataset.valor === Filters.state.status);
    });
  }

  function selecionarLocal(id) {
    MapModule.abrirLocal(id);
    fecharPainelMobile();
  }

  function renderListaLocais(locais) {
    el.locationList.innerHTML = "";
    const singular = locais.length === 1;
    el.resultsCount.textContent = `${locais.length} ${singular ? "local" : "locais"} encontrado${
      singular ? "" : "s"
    }`;

    if (locais.length === 0) {
      const vazio = document.createElement("p");
      vazio.className = "empty-state";
      vazio.textContent = "Nenhum local encontrado com os filtros/busca atuais.";
      el.locationList.appendChild(vazio);
      return;
    }

    locais.forEach((local) => {
      const categoria = CATEGORIES[local.category];
      const estado = Storage.getEstado(local.id);

      const li = document.createElement("li");
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "location-item";
      botao.style.setProperty("--cat-color", categoria.color);
      botao.addEventListener("click", () => selecionarLocal(local.id));

      const topo = document.createElement("div");
      topo.className = "location-item__top";

      const nome = document.createElement("strong");
      nome.textContent = local.name;

      const badges = document.createElement("span");
      badges.className = "location-item__badges";
      if (estado.favorito) badges.textContent += "★";
      if (estado.visitado) badges.textContent += " ✓";

      topo.appendChild(nome);
      topo.appendChild(badges);

      const meta = document.createElement("div");
      meta.className = "location-item__meta";
      meta.textContent = `${categoria.label} • ${local.region}`;

      botao.appendChild(topo);
      botao.appendChild(meta);
      li.appendChild(botao);
      el.locationList.appendChild(li);
    });
  }

  function renderTudo() {
    const visiveis = getLocaisVisiveis();
    MapModule.renderMarkers(visiveis);
    renderListaLocais(visiveis);
  }

  function onStorageToggle() {
    // Um favorito/visitado pode ter entrado ou saído dos filtros ativos
    // (ex.: desmarcar favorito com o filtro "Favoritos" ligado) — refazemos
    // a lista e os marcadores para refletir isso imediatamente.
    renderTudo();
  }

  function ligarEventos() {
    el.searchInput.addEventListener("input", (evento) => {
      Search.definirTermo(evento.target.value);
      renderTudo();
    });

    el.btnClearSearch.addEventListener("click", () => {
      el.searchInput.value = "";
      Search.limpar();
      renderTudo();
      el.searchInput.focus();
    });

    el.btnClearFilters.addEventListener("click", () => {
      Filters.limparFiltros();
      sincronizarCheckboxesCategorias();
      sincronizarStatusTabs();
      renderTudo();
    });

    if (el.sidebarHandle) {
      el.sidebarHandle.addEventListener("click", () => {
        el.sidebar.classList.toggle("aberta");
        window.setTimeout(() => MapModule.invalidateSize(), 260);
      });
    }

    window.addEventListener("resize", () => MapModule.invalidateSize());
  }

  function iniciar() {
    renderListaCategorias();
    renderStatusTabs();
    ligarEventos();
    MapModule.init({ onToggle: onStorageToggle });
    renderTudo();
  }

  document.addEventListener("DOMContentLoaded", iniciar);
})();
