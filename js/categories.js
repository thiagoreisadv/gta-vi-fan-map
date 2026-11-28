// Metadados visuais e textuais de cada categoria de marcador.
// Centralizado aqui para ser reaproveitado pelos filtros, marcadores e cartões.
const CATEGORIES = {
  missoes: { label: "Missões", color: "#ff2d78", icon: "★" },
  colecionaveis: { label: "Colecionáveis", color: "#2dd4ff", icon: "◆" },
  veiculos: { label: "Veículos", color: "#ff8a3d", icon: "▲" },
  propriedades: { label: "Propriedades", color: "#9d6bff", icon: "⌂" },
  lojas: { label: "Lojas", color: "#39e58c", icon: "$" },
  atividades: { label: "Atividades", color: "#ffd23d", icon: "●" },
  pontos: { label: "Pontos de Interesse", color: "#ff5d9e", icon: "✦" },
};

const CATEGORY_ORDER = [
  "missoes",
  "colecionaveis",
  "veiculos",
  "propriedades",
  "lojas",
  "atividades",
  "pontos",
];
