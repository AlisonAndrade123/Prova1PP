// Padrões Singleton e Observer: Gerencia o estado global do jogo.
let instancia = null;

export default class EstadoDoJogo {
    constructor(fabrica) {
        if (instancia) return instancia;
        this.fabrica = fabrica;
        this.observadores = [];
        this.ultimoEvento = {};
        instancia = this;
    }

    configurar() {
        this.inimigos = [
            this.fabrica.criar('inimigo', 'Chaves'),
            this.fabrica.criar('inimigo', 'Seu Madruga'),
            this.fabrica.criar('inimigo', 'Professor Girafales')
        ];
        this.jogadores = [
            this.fabrica.criar('jogador', 'Dona Florinda'),
            this.fabrica.criar('jogador', 'Jaiminho')
        ];
        this.jogadorAtual = this.jogadores[0]; 
        this.notificarObservadores();
    }

    adicionarObservador(obs) { this.observadores.push(obs); }
    notificarObservadores() {
        for (const obs of this.observadores) {
            obs.atualizar(this);
        }
    }

    selecionarJogador(idJogador) {
        this.jogadorAtual = this.jogadores.find(j => j.id === idJogador);
        this.ultimoEvento = { tipo: 'selecao', alvo: this.jogadorAtual };
        this.notificarObservadores();
    }

    aplicarDano(idInimigo) {
        const inimigo = this.inimigos.find(i => i.id === idInimigo);
        if (!inimigo || inimigo.vidaAtual <= 0) return;

        inimigo.vidaAtual -= this.jogadorAtual.dano;
        
        if (inimigo.vidaAtual <= 0) {
            inimigo.vidaAtual = 0;
            this.ultimoEvento = { tipo: 'derrota', alvo: inimigo };
        } else {
            this.ultimoEvento = { tipo: 'dano', alvo: inimigo };
        }
        this.notificarObservadores();
    }
}