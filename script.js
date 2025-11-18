document.addEventListener('DOMContentLoaded', function(){
    // Constantes de armazenamento
    const STORAGE_FONT_KEY = 'access_font_size';
    const STORAGE_CONTRAST_KEY = 'access_high_contrast';

    // Cria botão flutuante de acessibilidade se não existir
    let botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
    if (!botaoDeAcessibilidade) {
        botaoDeAcessibilidade = document.createElement('button');
        botaoDeAcessibilidade.id = 'botao-acessibilidade';
        botaoDeAcessibilidade.type = 'button';
        botaoDeAcessibilidade.setAttribute('aria-expanded', 'false');
        botaoDeAcessibilidade.title = 'Opções de acessibilidade';
        botaoDeAcessibilidade.innerHTML = 'A';
        document.body.appendChild(botaoDeAcessibilidade);
    }

    // Cria container de opções se não existir
    let opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');
    if (!opcoesDeAcessibilidade) {
        opcoesDeAcessibilidade = document.createElement('div');
        opcoesDeAcessibilidade.id = 'opcoes-acessibilidade';
        opcoesDeAcessibilidade.className = 'acess-options';
        opcoesDeAcessibilidade.innerHTML = `
            <button id="aumentar-fonte" class="acess-btn-option" type="button" aria-label="Aumentar fonte">A+</button>
            <button id="diminuir-fonte" class="acess-btn-option" type="button" aria-label="Diminuir fonte">A-</button>
            <button id="reset-fonte" class="acess-btn-option" type="button" aria-label="Resetar fonte">A</button>
            <button id="alterna-contraste" class="acess-btn-option" type="button" aria-label="Alternar contraste">Contraste</button>
        `;
        document.body.appendChild(opcoesDeAcessibilidade);
    }

    // Toggle do menu
    botaoDeAcessibilidade.addEventListener('click', function (){
        botaoDeAcessibilidade.classList.toggle('rotacao-botao');
        opcoesDeAcessibilidade.classList.toggle('apresenta-lista');

        const botaoSelecionado = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
        botaoDeAcessibilidade.setAttribute('aria-expanded', String(!botaoSelecionado));
    });

    // Referências dos botões
    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');
    const resetFonteBotao = document.getElementById('reset-fonte');
    const alternaContraste = document.getElementById('alterna-contraste');

    // Estado inicial (persistência)
    let tamanhoAtualFonte = parseFloat(localStorage.getItem(STORAGE_FONT_KEY)) || 1;
    document.documentElement.style.fontSize = `${tamanhoAtualFonte}rem`;

    const contrasteAtivo = localStorage.getItem(STORAGE_CONTRAST_KEY) === 'true';
    if (contrasteAtivo) document.body.classList.add('alto-contraste');

    // Funções de ajuste
    function aplicarTamanhoFonte(novoTamanho) {
        tamanhoAtualFonte = Math.max(0.6, Math.min(2.5, novoTamanho));
        document.documentElement.style.fontSize = `${tamanhoAtualFonte}rem`;
        localStorage.setItem(STORAGE_FONT_KEY, String(tamanhoAtualFonte));
    }

    aumentaFonteBotao.addEventListener('click', function(){
        aplicarTamanhoFonte(tamanhoAtualFonte + 0.1);
    });

    diminuiFonteBotao.addEventListener('click', function(){
        aplicarTamanhoFonte(tamanhoAtualFonte - 0.1);
    });

    resetFonteBotao.addEventListener('click', function(){
        aplicarTamanhoFonte(1);
    });

    alternaContraste.addEventListener('click', function(){
        document.body.classList.toggle('alto-contraste');
        const ativo = document.body.classList.contains('alto-contraste');
        localStorage.setItem(STORAGE_CONTRAST_KEY, String(ativo));
    });

    // Acessibilidade: permitir fechar opções clicando fora
    document.addEventListener('click', function(e){
        const alvo = e.target;
        if (!botaoDeAcessibilidade.contains(alvo) && !opcoesDeAcessibilidade.contains(alvo)) {
            if (opcoesDeAcessibilidade.classList.contains('apresenta-lista')) {
                opcoesDeAcessibilidade.classList.remove('apresenta-lista');
                botaoDeAcessibilidade.classList.remove('rotacao-botao');
                botaoDeAcessibilidade.setAttribute('aria-expanded', 'false');
            }
        }
    });

});

// Mantém possíveis chamadas de ScrollReveal caso a biblioteca exista
try{
    if (typeof ScrollReveal !== 'undefined'){
        ScrollReveal().reveal('#inicio', { delay: 500 });
        ScrollReveal().reveal('#tropicalia', { delay: 500 });
        ScrollReveal().reveal('#galeria', { delay: 500 });
        ScrollReveal().reveal('#contato', { delay: 500 });
    }
}catch(e){
    // silencioso
}