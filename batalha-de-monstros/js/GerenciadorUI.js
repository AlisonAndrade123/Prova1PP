// Observer: Responsável por atualizar a interface (DOM).
export default class GerenciadorUI {
    constructor(containerInimigos, containerJogadores) {
        this.containerInimigos = containerInimigos;
        this.containerJogadores = containerJogadores;
    }

    atualizar(estado) {
        this.desenhar(estado);
    }

    desenhar(estado) {
        this.containerInimigos.innerHTML = '';
        this.containerJogadores.innerHTML = '';

        estado.inimigos.forEach(inimigo => {
            const cardInimigo = this.criarCardPersonagem(inimigo);
            this.containerInimigos.appendChild(cardInimigo);
        });

        estado.jogadores.forEach(jogador => {
            const cardJogador = this.criarCardPersonagem(jogador, estado.jogadorAtual);
            this.containerJogadores.appendChild(cardJogador);
        });
    }

    criarCardPersonagem(personagem, jogadorAtual = null) {
        const card = document.createElement('div');
        card.className = 'card-personagem';
        card.dataset.id = personagem.id;

        let conteudoExtra = '';
        if (personagem.tipo === 'inimigo') {
            card.classList.add('card-inimigo');

            const percentualVida = (personagem.vidaAtual / personagem.vidaMaxima) * 100;
            let corVida;

            if (percentualVida <= 25) {
                corVida = '#e74c3c'; 
            } else if (percentualVida <= 60) {
                corVida = '#f1c40f'; 
            } else {
                corVida = '#2ecc71'; 
            }

            conteudoExtra = `
                <div class="info-vida">${personagem.vidaAtual} / ${personagem.vidaMaxima} HP</div>
                
                <!-- A variável CSS é definida diretamente no estilo do elemento -->
                <progress style="--barra-vida-cor: ${corVida};" value="${personagem.vidaAtual}" max="${personagem.vidaMaxima}"></progress>
                
                <button data-acao="atacar" data-alvo-id="${personagem.id}" ${personagem.vidaAtual <= 0 ? 'disabled' : ''}>GOLPEAR</button>
            `;
            if (personagem.vidaAtual <= 0) card.classList.add('morto');
        } else { 
            conteudoExtra = `
                <strong>Dano: ${personagem.dano}</strong>
                <button data-acao="selecionar" data-alvo-id="${personagem.id}">SELECIONAR</button>
            `;
            if (jogadorAtual && personagem.id === jogadorAtual.id) {
                card.classList.add('jogador-selecionado');
            }
        }
        
        card.innerHTML = `
            <img src="${personagem.imagem}" alt="${personagem.nome}">
            <h3>${personagem.nome}</h3>
            ${conteudoExtra}
        `;
        return card;
    }
}