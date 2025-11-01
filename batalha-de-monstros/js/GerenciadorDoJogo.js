// Padrão Facade: Orquestra as interações do usuário.
export default class GerenciadorDoJogo {
    constructor(estado) {
        this.estado = estado;
    }

    iniciar() {
        this.estado.configurar();
        this.configurarOuvintesDeEventos();
    }

    configurarOuvintesDeEventos() {
        document.body.addEventListener('click', (evento) => {
            const botao = evento.target.closest('button[data-acao]');
            if (!botao) return;

            const { acao, alvoId } = botao.dataset;

            if (acao === 'atacar') {
                this.estado.aplicarDano(alvoId);
            } else if (acao === 'selecionar') {
                this.estado.selecionarJogador(alvoId);
            }
        });
    }
}