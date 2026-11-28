// Estado dos filtros (categorias + status de progresso) e a lógica de
// combinação entre eles. Nenhuma categoria marcada = todas visíveis.
const Filters = (() => {
  const state = {
    categorias: new Set(), // vazio = todas as categorias visíveis
    status: "todos", // "todos" | "favoritos" | "pendentes"
  };

  function alternarCategoria(categoriaId) {
    if (state.categorias.has(categoriaId)) {
      state.categorias.delete(categoriaId);
    } else {
      state.categorias.add(categoriaId);
    }
  }

  function definirStatus(valor) {
    state.status = valor;
  }

  function limparFiltros() {
    state.categorias.clear();
    state.status = "todos";
  }

  function passaPorCategoria(local) {
    return state.categorias.size === 0 || state.categorias.has(local.category);
  }

  function passaPorStatus(local) {
    if (state.status === "todos") return true;
    const estado = Storage.getEstado(local.id);
    if (state.status === "favoritos") return estado.favorito;
    if (state.status === "pendentes") return !estado.visitado;
    return true;
  }

  function aplicar(locations) {
    return locations.filter((local) => passaPorCategoria(local) && passaPorStatus(local));
  }

  return { state, alternarCategoria, definirStatus, limparFiltros, aplicar };
})();
