// Base de locais do mapa ilustrativo.
//
// Este arquivo é o único lugar que você precisa editar para cadastrar,
// mover ou remover pontos — a interface (busca, filtros, marcadores, cartões)
// se adapta automaticamente ao conteúdo deste array.
//
// Formato de cada local:
//   id          string única e ESTÁVEL (nunca reaproveite um id já usado,
//               mesmo que o local original seja removido)
//   name        nome exibido no cartão e na lista
//   category    uma das chaves definidas em js/categories.js
//   region      nome da região fictícia (livre, mas mantenha consistente)
//   x, y        posição no mapa, na MESMA unidade do viewBox de
//               assets/map-base.svg (0,0 = canto superior esquerdo da arte,
//               x cresce para a direita, y cresce para baixo). Veja
//               js/coords.js para a conversão usada internamente.
//   description texto curto exibido no cartão
//   status      estado do próprio local no mundo do jogo (não é o progresso
//               do jogador): "disponivel" | "sazonal" | "bloqueado"
//
// O progresso do jogador (favorito / visitado) NÃO fica aqui — é guardado
// separadamente no navegador de cada pessoa (veja js/storage.js), então
// editar este arquivo nunca apaga o progresso de ninguém.

const LOCATIONS = [
  // Missões
  {
    id: "mis-001",
    name: "Depósito Abandonado",
    category: "missoes",
    region: "Zona Industrial Sul",
    x: 720,
    y: 1020,
    description: "Galpão enferrujado usado como ponto de encontro em uma missão de resgate noturna.",
    status: "disponivel",
  },
  {
    id: "mis-002",
    name: "Posto Avançado Noturno",
    category: "missoes",
    region: "Distrito Alfa",
    x: 780,
    y: 640,
    description: "Base temporária em um beco do centro, ativa apenas durante missões específicas.",
    status: "disponivel",
  },
  {
    id: "mis-003",
    name: "Doca Secreta",
    category: "missoes",
    region: "Distrito Marina",
    x: 1180,
    y: 700,
    description: "Doca pouco iluminada usada para entregas discretas entre contatos da trama.",
    status: "sazonal",
  },

  // Colecionáveis
  {
    id: "col-001",
    name: "Mural Escondido",
    category: "colecionaveis",
    region: "Distrito Alfa",
    x: 860,
    y: 560,
    description: "Mural de grafite em um beco pouco visitado do centro.",
    status: "disponivel",
  },
  {
    id: "col-002",
    name: "Concha Dourada",
    category: "colecionaveis",
    region: "Costa Rosa",
    x: 400,
    y: 1240,
    description: "Pequeno colecionável brilhante encravado na areia perto do quiosque.",
    status: "disponivel",
  },
  {
    id: "col-003",
    name: "Placa Antiga",
    category: "colecionaveis",
    region: "Vale Dourado",
    x: 260,
    y: 820,
    description: "Placa desbotada de uma estrada rural que já não existe mais.",
    status: "disponivel",
  },

  // Veículos
  {
    id: "vei-001",
    name: "Garagem Clandestina",
    category: "veiculos",
    region: "Zona Industrial Sul",
    x: 880,
    y: 1100,
    description: "Galpão com veículos modificados estacionados sem placa.",
    status: "disponivel",
  },
  {
    id: "vei-002",
    name: "Pátio de Lanchas",
    category: "veiculos",
    region: "Distrito Marina",
    x: 1250,
    y: 760,
    description: "Fileira de lanchas disponíveis perto do píer principal.",
    status: "disponivel",
  },
  {
    id: "vei-003",
    name: "Trilha de Terra",
    category: "veiculos",
    region: "Vale Dourado",
    x: 180,
    y: 950,
    description: "Caminho de terra ideal para testar veículos off-road.",
    status: "disponivel",
  },

  // Propriedades
  {
    id: "pro-001",
    name: "Cobertura Vista Mar",
    category: "propriedades",
    region: "Distrito Marina",
    x: 1320,
    y: 600,
    description: "Apartamento no último andar com vista para a baía.",
    status: "disponivel",
  },
  {
    id: "pro-002",
    name: "Fazenda do Vale",
    category: "propriedades",
    region: "Vale Dourado",
    x: 320,
    y: 720,
    description: "Propriedade rural ampla, cercada por plantações.",
    status: "disponivel",
  },
  {
    id: "pro-003",
    name: "Loft Industrial",
    category: "propriedades",
    region: "Zona Industrial Sul",
    x: 950,
    y: 980,
    description: "Antigo galpão reformado, próximo das fábricas.",
    status: "bloqueado",
  },

  // Lojas
  {
    id: "loj-001",
    name: "Mercearia 24h",
    category: "lojas",
    region: "Distrito Alfa",
    x: 700,
    y: 700,
    description: "Loja de conveniência sempre aberta, mesmo de madrugada.",
    status: "disponivel",
  },
  {
    id: "loj-002",
    name: "Loja de Surf",
    category: "lojas",
    region: "Costa Rosa",
    x: 550,
    y: 1200,
    description: "Pranchas, roupas de banho e acessórios de praia.",
    status: "disponivel",
  },
  {
    id: "loj-003",
    name: "Boutique da Marina",
    category: "lojas",
    region: "Distrito Marina",
    x: 1150,
    y: 620,
    description: "Roupas e acessórios para quem circula pela orla.",
    status: "disponivel",
  },

  // Atividades
  {
    id: "ati-001",
    name: "Arena de Corrida",
    category: "atividades",
    region: "Zona Industrial Sul",
    x: 820,
    y: 1150,
    description: "Circuito improvisado entre os galpões, usado para corridas informais.",
    status: "disponivel",
  },
  {
    id: "ati-002",
    name: "Mirante da Ilha",
    category: "atividades",
    region: "Ilha Verde",
    x: 1620,
    y: 360,
    description: "Trilha curta com vista panorâmica da costa.",
    status: "disponivel",
  },
  {
    id: "ati-003",
    name: "Trilha de Bike",
    category: "atividades",
    region: "Vale Dourado",
    x: 220,
    y: 1000,
    description: "Percurso cercado por plantações, bom para passeios tranquilos.",
    status: "disponivel",
  },

  // Pontos de Interesse
  {
    id: "pon-001",
    name: "Farol da Ilha",
    category: "pontos",
    region: "Ilha do Farol",
    x: 1800,
    y: 760,
    description: "Farol histórico ainda em funcionamento, visível de longe à noite.",
    status: "disponivel",
  },
  {
    id: "pon-002",
    name: "Mirante do Topo",
    category: "pontos",
    region: "Ilha Verde",
    x: 1680,
    y: 300,
    description: "Ponto mais ao norte do mapa, com vista para o arquipélago inteiro.",
    status: "disponivel",
  },
  {
    id: "pon-003",
    name: "Cais Sul",
    category: "pontos",
    region: "Costa Rosa",
    x: 300,
    y: 1300,
    description: "Cais de madeira na ponta mais ao sul da baía.",
    status: "disponivel",
  },
];
