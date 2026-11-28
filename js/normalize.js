// Normaliza texto para comparação na busca: minúsculas e sem acentos/diacríticos,
// para que "missao", "missão" e "MISSÃO" sejam todos equivalentes.
function normalizarTexto(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}
