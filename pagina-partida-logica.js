/**
 * AUDIOS
 */

import { Carta } from "./clases/carta.js";
import { Cartas_Mazo } from "./clases/cartas-mazo.js";
import { Partida } from "./clases/partida.js";
import { Jugador } from "./clases/jugador.js";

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

const carta_jugador_img = document.getElementById('carta-jugador-img');

const moises = new Jugador("Moisés");

moises.cartas.push(new Carta(4, "verde", false, false));
moises.cartas.push(new Carta(8, "rojo", false, false));
moises.cartas.push(new Carta(8, "azul", false, false));

moises.cartas.push(new Carta(8, "rojo", false, false));
moises.cartas.push(new Carta(4, "azul", false, false));
moises.cartas.push(new Carta(2, "amarillo", false, false));
moises.cartas.push(new Carta(1, "azul", false, false));



moises.seleccionarCarta(carta_jugador_img);

