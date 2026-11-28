// Ponte única entre o sistema de coordenadas da arte (assets/map-base.svg)
// e o CRS.Simple do Leaflet. Qualquer lugar do código que precise converter
// um ponto x/y do mapa ilustrativo para o mapa deve passar por aqui.
//
// Convenção: a origem (0,0) é o canto SUPERIOR ESQUERDO da arte, com x
// crescendo para a direita e y crescendo para BAIXO — igual a coordenadas
// de imagem/SVG comuns. Isso é o que você usa ao cadastrar um novo local em
// js/data.js.
//
// O Leaflet, em CRS.Simple, usa [lat, lng] onde lat CRESCE PARA CIMA. Para
// que um y maior (mais para baixo na arte) fique mais para baixo no mapa,
// invertemos o sinal de y ao converter: lat = -y, lng = x.

const MAP_SIZE = { width: 2000, height: 1400 };

function pointToLatLng(point) {
  return L.latLng(-point.y, point.x);
}

function getMapBounds() {
  const topLeft = pointToLatLng({ x: 0, y: 0 });
  const bottomRight = pointToLatLng({ x: MAP_SIZE.width, y: MAP_SIZE.height });
  return L.latLngBounds(topLeft, bottomRight);
}
