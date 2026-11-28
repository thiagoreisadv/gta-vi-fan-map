# Mapa de Fãs — inspirado em GTA VI

Site estático (HTML + CSS + JavaScript puro, sem build e sem backend) de um
mapa interativo de fãs inspirado em GTA VI, com base cartográfica **ilustrativa
e original** (sem reproduzir o mapa real do jogo) e locais de exemplo nas
categorias Missões, Colecionáveis, Veículos, Propriedades, Lojas, Atividades
e Pontos de Interesse.

> Conteúdo de fã, feito com arte própria. Sem vínculo oficial com a Rockstar
> Games ou a Take-Two Interactive.

## Como abrir localmente

O mapa (`assets/map-base.svg`) é carregado via `fetch()` pelo JavaScript, e a
maioria dos navegadores **bloqueia esse carregamento** quando o `index.html`
é aberto diretamente do disco (endereço começando com `file://`). Por isso, a
forma recomendada e oficialmente suportada de testar o site é por um servidor
local:

```powershell
cd "D:\Programas\GTA vi"
python -m http.server 8000
```

Depois acesse **http://localhost:8000** no navegador.

Se preferir outra ferramenta, qualquer servidor estático simples funciona
igual, por exemplo `npx serve .`.

Se o mapa não carregar (fundo do mapa aparece vazio com uma mensagem de
erro na tela), o motivo quase sempre é esse: o site foi aberto via
`file://` em vez de `http://localhost:...`.

A biblioteca de mapas (Leaflet) é carregada a partir de um CDN
(`unpkg.com`), então **é necessária conexão com a internet** mesmo rodando
localmente — apenas os arquivos do próprio projeto (HTML/CSS/JS/SVG) são
locais.

## Estrutura do projeto

```
index.html          ponto de entrada
css/                 estilos (tema escuro, layout responsivo, sidebar, mapa)
js/
  categories.js      cores/ícones/labels de cada categoria de marcador
  data.js            >>> lista de locais do mapa (edite aqui para cadastrar pontos)
  storage.js         favoritos/visitados salvos no localStorage do navegador
  normalize.js       normalização de texto (remove acentos) para a busca
  coords.js          conversão única de coordenadas x/y -> Leaflet (CRS.Simple)
  map.js             inicialização do Leaflet, carregamento do SVG, marcadores
  filters.js         estado e lógica dos filtros de categoria/status
  search.js          lógica de busca por nome/região/categoria
  app.js             liga tudo à interface (eventos, listas, painel mobile)
assets/
  map-base.svg       arte vetorial original da base cartográfica
```

## Como cadastrar um novo local

Edite **apenas `js/data.js`** — a interface inteira (busca, filtros,
marcadores, cartões) é gerada a partir desse array, então não é preciso
tocar em HTML/CSS/JS de interface.

```js
{
  id: "loj-004",              // único e ESTÁVEL — nunca reaproveite um id removido
  name: "Nome do local",
  category: "lojas",          // precisa existir em js/categories.js
  region: "Nome da região",   // livre, mas mantenha consistente com os demais
  x: 700,                     // posição na arte (veja abaixo)
  y: 650,
  description: "Descrição curta exibida no cartão.",
  status: "disponivel",       // "disponivel" | "sazonal" | "bloqueado"
}
```

### Convenção de coordenadas (x, y)

- A origem `(0, 0)` é o **canto superior esquerdo** da arte em
  `assets/map-base.svg` (viewBox `0 0 2000 1400`).
- `x` cresce para a **direita**, `y` cresce para **baixo** — igual a
  coordenadas de imagem comuns (não confunda com latitude/longitude).
- Toda a conversão para o sistema interno do Leaflet (`CRS.Simple`) está
  concentrada em uma única função, `pointToLatLng()`, em `js/coords.js`. Não
  é preciso mexer nela para cadastrar pontos — só usar `x`/`y` normalmente.
- Dica para calibrar um ponto novo: abra `assets/map-base.svg` em um editor
  vetorial (ou no navegador) e veja a posição aproximada dentro do
  `viewBox` de 2000×1400.

### Progresso do jogador (favoritos/visitados)

Fica salvo separadamente, no `localStorage` do navegador de cada pessoa
(chave `gtavi-fan-map-progress-v1`), nunca em `js/data.js`. Isso significa
que você pode editar/substituir locais livremente sem apagar o progresso de
quem já visitou o site.

## Como trocar a base cartográfica

Substitua `assets/map-base.svg` por outra arte, mantendo:
- o mesmo `viewBox` (`0 0 2000 1400`), ou
- se mudar o tamanho, atualize `MAP_SIZE` em `js/coords.js` para o novo
  `width`/`height` e recalibre as coordenadas `x`/`y` dos locais em
  `js/data.js` proporcionalmente.

## Publicando no GitHub Pages

1. Crie um repositório no GitHub e suba o conteúdo desta pasta:
   ```powershell
   git init
   git add .
   git commit -m "Primeira versão do mapa de fãs"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
   git push -u origin main
   ```
2. No GitHub, vá em **Settings → Pages**, selecione a branch `main` e a
   pasta `/ (root)`, e salve.
3. O site ficará disponível em
   `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/`.

Como o GitHub Pages de projeto publica em um subcaminho (não na raiz do
domínio), **todos os caminhos deste projeto já são relativos**
(`css/...`, `js/...`, `assets/...`, sem barra inicial) — não é necessário
nenhum ajuste adicional nos arquivos para publicar.
