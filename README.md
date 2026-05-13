# 🚗 Car Sellection

Site interativo de apresentação de carros esportivos de luxo, com carousel animado, transições CSS e navegação dinâmica via JavaScript puro.

---

## 📸 Preview

> Carousel fullscreen com Porsche 911 Turbo, Ferrari e Lamborghini — layout dark com gradiente roxo e detalhes em verde-limão (#beff1b).

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura semântica da página |
| CSS3 | Animações, transições, Flexbox e Grid |
| JavaScript Vanilla | Lógica de navegação do carousel |
| Google Fonts | League Gothic + Poppins |

---

## 📁 Estrutura do Projeto

```
car-sellection/
│
├── index.html              → estrutura da página
├── style.css               → estilos e animações
├── scripts.js              → lógica do carousel
└── img/
    ├── o logo.png
    ├── carro1.png          → Porsche 911 Turbo
    ├── carro2.png          → Ferrari
    ├── carro3.png          → Lamborghini
    ├── maior.png           → ícone da seta
    └── maior - Copia.png
```

---

## ⚙️ Funcionalidades

- ✅ Carousel com 3 carros navegável pelos botões `←` e `→`
- ✅ Navegação circular (do último volta pro primeiro e vice-versa)
- ✅ Animação de entrada em cascata: tag → título → descrição → botão
- ✅ Imagem do carro rotaciona ao entrar em tela
- ✅ Indicadores de posição (dots + número 01/02/03) atualizados dinamicamente
- ✅ Header fixo que não rola com a página
- ✅ `overflow: hidden` no body evita scroll horizontal durante as animações

---

## 🎨 Design

| Elemento | Valor |
|---|---|
| Background | `radial-gradient(#7f3e9e, #6d00d9)` |
| Cor de destaque | `#beff1b` (verde-limão) |
| Fonte dos títulos | League Gothic |
| Fonte do corpo | Poppins |
| Tema | Dark / Esportivo |

---

## 📄 Explicação do HTML

O HTML é dividido em três blocos principais:

### `<header>`
Fixo no topo via `position: fixed`. Usa CSS Grid com duas colunas (`1fr` para o logo e `600px` para o nav) para alinhar logo e menu lado a lado.

### `<section class="container">`
Seção principal fullscreen (`height: 100vh`). Contém três elementos:

- **`.list`** — agrupa os três cards dos carros. Cada card é um `.item` com `position: absolute`, todos empilhados no mesmo lugar. Apenas o que tem a classe `.active` fica visível.
- **`.arrows`** — os dois botões de navegação com `id="prev"` e `id="next"` usados pelo JavaScript.
- **`.indicators`** — exibe o número do slide atual (`01`, `02`, `03`) e os três dots de navegação.

### Ordem da `<script>`
A tag `<script>` fica no **final do `<body>`** para garantir que todo o HTML já foi carregado antes do JavaScript tentar selecionar os elementos.

---

## 🎨 Explicação do CSS

### Reset (`*`)
Remove `margin`, `padding` e define `box-sizing: border-box` em todos os elementos para evitar comportamentos inesperados de tamanho e espaçamento.

### Sistema de animação
O carousel funciona inteiramente com CSS + uma classe `.active` controlada pelo JS:

**Estado padrão (sem `.active`):**
```css
.list .item {
    transform: translateX(100vw); /* fora da tela à direita */
    opacity: 0;                   /* invisível */
}
```

**Estado ativo (com `.active`):**
```css
.list .item.active {
    transform: translateX(0); /* posição normal */
    opacity: 1;               /* visível */
}
```

### Animação em cascata do conteúdo
Cada elemento de texto tem um `transition-delay` diferente, criando o efeito de entrada sequencial:

| Elemento | Delay |
|---|---|
| `.carro-informação` | 0.3s |
| `h2` (nome do carro) | 0.5s |
| `.descrição` | 0.7s |
| `.informação` (botão) | 0.9s |

### Linha horizontal (`::before`)
O pseudoelemento `::before` em cada `.item` desenha a linha branca que conecta visualmente as duas setas de navegação.

### `outline: none` nos botões
Remove o contorno padrão do navegador que aparecia ao clicar nos botões de seta.

---

## 📜 Explicação do JavaScript

### Seleção de elementos
```js
let prevButton    = document.getElementById("prev");
let nextButton    = document.getElementById("next");
let container     = document.querySelector(".container");
let items         = container.querySelectorAll(".list .item"); // NodeList com 3 cards
let dots          = indicators.querySelectorAll("ul li");      // NodeList com 3 dots
let numberDisplay = indicators.querySelector(".number");
```

### Variáveis de controle
```js
let active = 0;                      // índice do card visível (começa no 0)
let lastPosition = items.length - 1; // índice do último card (= 2)
```

### Função `goTo(index)`
Função central que recebe o índice do card de destino e executa a troca:

```js
function goTo(index) {
    items[active].classList.remove("active"); // saída do card atual
    dots[active].classList.remove("active");  // dot atual volta ao verde

    active = index;                           // atualiza o índice

    items[active].classList.add("active");    // entrada do novo card
    dots[active].classList.add("active");     // dot novo fica branco

    // atualiza "01" / "02" / "03"
    numberDisplay.textContent = String(active + 1).padStart(2, "0");
}
```

### Navegação circular com operador ternário
```js
// Botão NEXT
let next = active === lastPosition ? 0 : active + 1;
// Se está no último → vai pro primeiro | Senão → avança um

// Botão PREV
let prev = active === 0 ? lastPosition : active - 1;
// Se está no primeiro → vai pro último | Senão → volta um
```

### Fluxo completo de uma troca de slide

```
Clique no botão
    → calcula próximo índice (com loop circular)
    → goTo(index) é chamada
    → remove .active do card/dot atual  → CSS anima a saída
    → adiciona .active no novo card/dot → CSS anima a entrada
    → atualiza o número
    → CSS cuida de todas as transições automaticamente
```

---

## 🚀 Como Rodar

1. Clone ou baixe o repositório
2. Abra o `index.html` diretamente no navegador

```bash
# Recomendado: rode com Live Server no VS Code
# Clique com botão direito no index.html → Open with Live Server
```

> Sem dependências externas — 100% HTML, CSS e JavaScript puro.

---

## 👨‍💻 Autor

Desenvolvido como projeto criativo de front-end com foco em **animações CSS** e **manipulação do DOM** com JavaScript puro.