// Padrão Factory: Centraliza a criação dos personagens.
export default class FabricaDePersonagens {
    
    criar(tipo, nome) {
        if (tipo === 'inimigo') return this.criarInimigo(nome);
        if (tipo === 'jogador') return this.criarJogador(nome);
    }

    criarInimigo(nome) {
        let id = `inimigo-${nome.toLowerCase().replace(/\s+/g, '-')}`;
        switch (nome) {
            case 'Chaves':
                return { 
                    id, nome, vidaMaxima: 200, vidaAtual: 200, 
                    imagem: 'img/chaves.png', tipo: 'inimigo',
                    somDano: 'audio/chaves-grito.mp3',
                    somDerrota: 'audio/chaves-derrota.mp3'
                };
            case 'Seu Madruga':
                 return { 
                    id, nome, vidaMaxima: 150, vidaAtual: 150, 
                    imagem: 'img/seu-madruga.png', tipo: 'inimigo',
                    somDano: 'audio/madruga-grito.mp3',
                    somDerrota: 'audio/madruga-derrota.mp3'
                };
            case 'Professor Girafales':
                return { 
                    id, nome, vidaMaxima: 120, vidaAtual: 120, 
                    imagem: 'img/prof-girafales.png', tipo: 'inimigo',
                    somDano: 'audio/girafales-grito.mp3',
                    somDerrota: 'audio/girafales-derrota.mp3'
                };
            default:
                throw new Error(`Inimigo desconhecido: ${nome}`);
        }
    }

    criarJogador(nome) {
        let id = `jogador-${nome.toLowerCase().replace(/\s+/g, '-')}`;
        switch (nome) {
            case 'Dona Florinda':
                return { id, nome, dano: 30, imagem: 'img/dona-florinda.png', tipo: 'jogador' };
            case 'Jaiminho':
                return { id, nome, dano: 15, imagem: 'img/jaiminho.png', tipo: 'jogador' };
            default:
                throw new Error(`Jogador desconhecido: ${nome}`);
        }
    }
}