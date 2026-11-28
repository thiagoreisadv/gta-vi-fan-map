// Progresso do jogador (favoritos e visitados), guardado no localStorage do
// navegador. Fica deliberadamente separado de js/data.js: atualizar a base
// de locais nunca apaga o progresso de quem já usou o site.
const Storage = (() => {
  const KEY = "gtavi-fan-map-progress-v1";

  function lerTudo() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (erro) {
      console.warn("Não foi possível ler o progresso salvo:", erro);
      return {};
    }
  }

  function salvarTudo(dados) {
    try {
      localStorage.setItem(KEY, JSON.stringify(dados));
    } catch (erro) {
      console.warn("Não foi possível salvar o progresso:", erro);
    }
  }

  function getEstado(id) {
    const tudo = lerTudo();
    return tudo[id] || { favorito: false, visitado: false };
  }

  function alternar(id, campo) {
    const tudo = lerTudo();
    const atual = tudo[id] || { favorito: false, visitado: false };
    atual[campo] = !atual[campo];
    tudo[id] = atual;
    salvarTudo(tudo);
    return atual;
  }

  function isFavorito(id) {
    return getEstado(id).favorito;
  }

  function isVisitado(id) {
    return getEstado(id).visitado;
  }

  return { getEstado, alternar, isFavorito, isVisitado };
})();
