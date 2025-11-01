// Observer: Responsável por tocar os sons dos inimigos. (Versão Robusta)
export default class GerenciadorAudio {
    constructor(playerSomDano, playerSomDerrota) {
        this.playerSomDano = playerSomDano;
        this.playerSomDerrota = playerSomDerrota;
    }

    atualizar(estado) {
        const evento = estado.ultimoEvento;
        if (!evento.alvo || evento.alvo.tipo !== 'inimigo' || evento.tipo === 'selecao') return;

        if (evento.tipo === 'dano') {
            this.tocarSom(this.playerSomDano, evento.alvo.somDano, 'dano');
        } else if (evento.tipo === 'derrota') {
            this.tocarSom(this.playerSomDerrota, evento.alvo.somDerrota, 'derrota');
        }
    }

    tocarSom(player, caminhoDoSom, tipo) {
        if (!player) {
            console.error(`Erro: O player de áudio para o som de '${tipo}' não foi encontrado. Verifique se a tag <audio> correspondente existe no HTML e se o ID está correto.`);
            return; 
        }
        
        if (!caminhoDoSom) {
            console.warn(`Aviso: O personagem não tem um som definido para o evento de '${tipo}'.`);
            return;
        }

        player.src = caminhoDoSom;
        player.currentTime = 0;
        player.play().catch(e => console.error("Erro ao tentar reproduzir o áudio:", e));
    }
}