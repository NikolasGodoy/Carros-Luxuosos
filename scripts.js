// ============================================================
// SELEÇÃO DOS ELEMENTOS DO HTML
// ============================================================

let prevButton = document.getElementById("prev");
// Busca o botão de voltar pelo id="prev" definido no HTML
// Resultado: referência ao <button id="prev"> da seta esquerda

let nextButton = document.getElementById("next");
// Busca o botão de avançar pelo id="next" definido no HTML
// Resultado: referência ao <button id="next"> da seta direita

let container = document.querySelector(".container");
// Busca o primeiro elemento com a classe .container na página
// Resultado: referência à <section class="container"> — elemento pai de tudo

let items = container.querySelectorAll(".list .item");
// Busca TODOS os .item que estão dentro da .list, dentro do container
// Resultado: uma NodeList (lista) com os 3 cards [card1, card2, card3]
// É por isso que os .item precisam estar DENTRO da .list no HTML
// Se estiverem fora, esse querySelector não os encontra — o carousel quebra

let indicators = document.querySelector(".indicators");
// Busca o elemento com classe .indicators
// Resultado: referência à <div class="indicators"> que contém número e dots

let dots = indicators.querySelectorAll("ul li");
// Busca todos os <li> dentro do <ul> que está dentro de .indicators
// Resultado: NodeList com os 3 dots [dot1, dot2, dot3]

let numberDisplay = indicators.querySelector(".number");
// Busca o elemento com classe .number dentro de .indicators
// Resultado: referência à <div class="number">01</div>
// É esse elemento que vai ter o texto atualizado pelo JS

// ============================================================
// VARIÁVEIS DE CONTROLE DO CAROUSEL
// ============================================================

let active = 0;
// Guarda o índice do card atualmente visível
// Começa em 0 (primeiro card — Porsche)
// Arrays em JS começam do índice 0: [0=Porsche, 1=Ferrari, 2=Lamborghini]

let lastPosition = items.length - 1;
// items.length = 3 (total de cards)
// 3 - 1 = 2 → índice do último card (Lamborghini)
// Usado para saber quando chegou no fim e precisa voltar pro início

// ============================================================
// FUNÇÃO PRINCIPAL — MUDA O SLIDE ATIVO
// ============================================================

function goTo(index) {
// Função que recebe o índice do card para onde queremos ir
// É chamada pelos botões next e prev passando o novo índice

    items[active].classList.remove("active");
    // Remove a classe .active do card que está visível agora
    // Ex: se active = 0, remove .active do card da Porsche
    // No CSS, sem .active o card vai para translateX(100vw) e opacity: 0
    // Isso dispara a animação de saída do card atual

    dots[active].classList.remove("active");
    // Remove .active do dot correspondente ao card atual
    // No CSS, sem .active o dot volta para a cor verde-limão (#beff1b)

    active = index;
    // Atualiza a variável active com o novo índice recebido
    // A partir daqui, active já aponta pro novo card

    items[active].classList.add("active");
    // Adiciona .active no novo card
    // No CSS, com .active o card vai para translateX(0) e opacity: 1
    // Isso dispara todas as animações de entrada: carro, título, descrição, botão

    dots[active].classList.add("active");
    // Adiciona .active no dot correspondente ao novo card
    // No CSS, com .active o dot fica branco (#fff) — indica o slide atual

    numberDisplay.textContent = String(active + 1).padStart(2, "0");
    // Atualiza o número grande exibido no canto inferior esquerdo
    // active + 1 → converte índice 0 para número 1 (usuário vê 1, não 0)
    // String(...) → converte o número para texto
    // .padStart(2, "0") → garante sempre 2 dígitos: 1 → "01", 2 → "02", 3 → "03"
}

// ============================================================
// EVENTOS DE CLIQUE DOS BOTÕES
// ============================================================

nextButton.onclick = () => {
// Define o que acontece quando o botão de avançar (seta direita) é clicado
// Arrow function: sintaxe moderna equivalente a function() {}

    let next = active === lastPosition ? 0 : active + 1;
    // Operador ternário — funciona como um if/else em uma linha:
    // SE active === lastPosition (estamos no último card = Lamborghini)
    //   ENTÃO next = 0 (volta pro primeiro card = Porsche) → navegação circular
    //   SENÃO next = active + 1 (avança pro próximo card normalmente)
    // Exemplos:
    //   active=0 → next=1 (Porsche → Ferrari)
    //   active=1 → next=2 (Ferrari → Lamborghini)
    //   active=2 → next=0 (Lamborghini → Porsche) ← loop circular

    goTo(next);
    // Chama a função goTo passando o índice calculado acima
    // goTo faz toda a troca de classes e atualiza o número
};

prevButton.onclick = () => {
// Define o que acontece quando o botão de voltar (seta esquerda) é clicado

    let prev = active === 0 ? lastPosition : active - 1;
    // Operador ternário para navegação inversa:
    // SE active === 0 (estamos no primeiro card = Porsche)
    //   ENTÃO prev = lastPosition (vai pro último card = Lamborghini) → loop circular
    //   SENÃO prev = active - 1 (volta pro card anterior normalmente)
    // Exemplos:
    //   active=2 → prev=1 (Lamborghini → Ferrari)
    //   active=1 → prev=0 (Ferrari → Porsche)
    //   active=0 → prev=2 (Porsche → Lamborghini) ← loop circular

    goTo(prev);
    // Chama a função goTo passando o índice calculado acima
};

// ============================================================
// RESUMO DO FLUXO COMPLETO
// ============================================================
// 1. Usuário clica em next ou prev
// 2. O onclick calcula qual é o próximo índice (com loop circular)
// 3. goTo(index) é chamada com esse índice
// 4. goTo remove .active do card/dot atual → CSS anima a saída
// 5. goTo adiciona .active no novo card/dot → CSS anima a entrada
// 6. goTo atualiza o número (01, 02, 03)
// 7. O CSS cuida de todas as animações automaticamente via transition
// ============================================================