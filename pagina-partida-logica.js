/**
 * AUDIOS
 */

import { Carta } from "./clases/carta.js";
import { Cartas_Mazo } from "./clases/cartas-mazo.js";
import { Partida } from "./clases/partida.js";
import { Jugador } from "./clases/jugador.js";
import { Enemigo } from "./clases/enemigo.js";

const psychosocial = document.getElementById("psychosocial");

/**
 * BOTÓN PARA LA MÚSICA
 */

let iniciar_pausar = 1;

const btn_musica = document.getElementById("btn-musica");


/*LISTENER PARA LLAMAR A LA FUNCIÓN */
btn_musica.addEventListener("click", () => {
  iniciar_pausar_musica();
});



/*LÓGICA PARA PAUSAR Y REPRODUCIFR LA MÚSICA */

function iniciar_pausar_musica() {
    if (iniciar_pausar % 2 == 0) {
        btn_musica.textContent = "🔇";
        psychosocial.pause();
        iniciar_pausar++;
        console.log(iniciar_pausar);
    } else {
        btn_musica.textContent = "🔊";
        psychosocial.play();
        psychosocial.volume = 0.05;
        iniciar_pausar++;
    }

    console.log(iniciar_pausar);
}


//color bombillo:

const color_indicador = document.getElementById('color-indicator');

const img_carta_jugador = document.getElementById('img-carta-jugador');
const img_carta_partida = document.getElementById('img-carta-partida');

const moises = new Jugador("Moises");
const hugo = new Enemigo("Hugo");

const partida = new Partida(moises,hugo, img_carta_partida, color_indicador);

moises.cartas.push(new Carta(1,"rojo", false,false));
moises.cartas.push(new Carta(7,"rojo", false,false));
moises.cartas.push(new Carta(3,"rojo", false,false));
moises.cartas.push(new Carta(1,"azul", false,false));

console.log(moises.cartas);

moises.seleccionarCarta(img_carta_jugador, partida);