import FabricaDePersonagens from './FabricaDePersonagens.js';
import EstadoDoJogo from './EstadoDoJogo.js';
import GerenciadorUI from './GerenciadorUI.js';
import GerenciadorAudio from './GerenciadorAudio.js';
import GerenciadorDoJogo from './GerenciadorDoJogo.js';

const containerInimigos = document.getElementById('container-inimigos');
const containerJogadores = document.getElementById('container-jogadores');
const somDano = document.getElementById('somDano');
const somDerrota = document.getElementById('somDerrota'); 

console.log("Verificando elementos de áudio:");
console.log("Elemento 'somDano':", somDano);
console.log("Elemento 'somDerrota':", somDerrota); 

const fabrica = new FabricaDePersonagens();
const estado = new EstadoDoJogo(fabrica); 
const ui = new GerenciadorUI(containerInimigos, containerJogadores);
const audio = new GerenciadorAudio(somDano, somDerrota);
const gerenciadorDoJogo = new GerenciadorDoJogo(estado); 

estado.adicionarObservador(ui);
estado.adicionarObservador(audio);

gerenciadorDoJogo.iniciar();