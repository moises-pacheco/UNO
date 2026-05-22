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


//cartas cantidad
const cartas_catidad_jugador = document.getElementById("cartas-cantidad-jugador");
const cartas_cantidad_enemigo = document.getElementById("cartas-cantidad-enemigo");

//Componentes de partida:

const turno_texto = document.querySelector(".turno-jugador h1");

const moises = new Jugador("Moises");
const hugo = new Enemigo("Hugo");
const partida = new Partida(moises, hugo, img_carta_partida, color_indicador);
const mazo = new Cartas_Mazo();

mazo.repartirCartas(partida.getJugadoresPartida());

let juegoTerminado = false;

function revisarFinDelJuego() {
  if (moises.cartas.length === 0) {
    juegoTerminado = true;
    turno_texto.textContent = "¡MOISÉS GANÓ!";
    return true;
  }
  if (hugo.cartas.length === 0) {
    juegoTerminado = true;
    turno_texto.textContent = "¡HUGO GANÓ!";
    return true;
  }
  return false;
}

function turnoEnemigo() {
  if (juegoTerminado) return;
  turno_texto.textContent = "TURNO DE HUGO";

  setTimeout(() => {
    if (juegoTerminado) return;
    const jugo = hugo.lanzarCarta(partida);
    if (!jugo) mazo.entregarCartaJugador(hugo);

    cartas_cantidad_enemigo.textContent = `${hugo.cartas.length} cartas`;
    if (revisarFinDelJuego()) return;
    turnoJugador();
  }, 1000);
}

function turnoJugador() {
  if (juegoTerminado) return;
  moises.miTurno = true;
  turno_texto.textContent = "TURNO DE MOISÉS";
  cartas_cantidad_enemigo.textContent = `${hugo.cartas.length} cartas`;
  img_carta_jugador.src = moises.cartas[moises.jugador_indice_carta].obtenerRutaImagen();
}

moises.seleccionarCarta(img_carta_jugador, mazo, cartas_catidad_jugador, partida, ()     => {
  if (juegoTerminado) return;
  if (revisarFinDelJuego()) return;
  turnoEnemigo();
});

turnoJugador();