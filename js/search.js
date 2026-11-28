// Busca por nome, região ou categoria, com normalização de acentos.
const Search = (() => {
  let termo = "";

  function definirTermo(novoTermo) {
    termo = novoTermo || "";
  }

  function limpar() {
    termo = "";
  }

  function getTermo() {
    return termo;
  }

  function aplicar(locations) {
    const alvo = normalizarTexto(termo);
    if (!alvo) return locations;
    return locations.filter((local) => {
      const categoria = CATEGORIES[local.category];
      const campos = [local.name, local.region, categoria ? categoria.label : local.category];
      return campos.some((campo) => normalizarTexto(campo).includes(alvo));
    });
  }

  return { definirTermo, limpar, getTermo, aplicar };
})();
