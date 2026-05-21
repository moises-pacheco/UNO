import { Carta } from "./carta.js";
import { Cartas_Comodin } from "./carta-comodin.js";
import { Jugador } from "./jugador.js";
import { Enemigo } from "./enemigo.js";

export class Cartas_Mazo {
  cartas = [];

  constructor() {
    //Un array de los colores permitidos para luego ir agregándolo uno por uno.
    const colores = ["rojo", "amarillo", "verde", "azul"];

    //Cartas normales y cartas con acción
    for (const color of colores) {
      // 1 carta de número 0
      this.cartas.push(new Carta(0, color, false, false));

      // 2 cartas de números 1-9
      for (let num = 1; num <= 9; num++) {
        this.cartas.push(new Carta(num, color, false, false));
        this.cartas.push(new Carta(num, color, false, false));
      }

      // 2 cartas de reversa (placeholder número 0)
      this.cartas.push(new Carta(0, color, true, false));
      this.cartas.push(new Carta(0, color, true, false));

      // 2 cartas de bloqueo (placeholder número 0)
      this.cartas.push(new Carta(0, color, false, true));
      this.cartas.push(new Carta(0, color, false, true));
    }

    //Asignar los comodines (solo permiten cuatro cartas para +4 y cuatro cartas para cambio de color).
    for (let i = 0; i <= 4; i++) {
      this.cartas.push(new Cartas_Comodin("Más cuatro", true, false)); // Carta: +4
      this.cartas.push(new Cartas_Comodin("Cambio de color", false, true)); // Carta: Cambio de color.
    }
  }

  //Método para repatir cartas y que las cartas se asignen de manera aleatoria.
  /**
   *
   * @param {Array} jugadores_partida
   */

  repartirCartas(jugadores_partida) {
    //Bucle para identificar los jugadores.
    for (let i = 0; i <= jugadores_partida.length; i++) {
      if (jugadores_partida[i] instanceof Jugador) {
        //Bucle para repartir 7 cartas en cada iteración para el 'Jugador'.
        this.entregarCartasAleatorias(jugadores_partida[i]); //Entrega la carta de manera aleatoria
      }
      //Bucle para repartir 7 cartas en cada iteración para el 'Enemigo'
      if (jugadores_partida[i] instanceof Enemigo) {
        this.entregarCartasAleatorias(jugadores_partida[i]); //Entrega la carta de manera aleatoria
      }
    }
  }

  // Método para entregar una carta de manera aleatoria.
  entregarCartasAleatorias(jugador) {
    //Repite el bucle 7 veces y en cada iteracion reparte una carta de manera aleatoria.
    for (let y = 0; y <= 7; y++) {
      jugador.recibirCarta(
        this.cartas[this.generarNumeroAleatorioParaPosicionDeCartas()],
      );
    }
  }

  //Método para generar número aleatorio entre las cartas del mazo.
  generarNumeroAleatorioParaPosicionDeCartas() {
    let maximo_cartas_mazo = this.cartas.length; // -> Máximo de cartas que hay en el mazo.
    let minimo_cartas_mazo = 1; // -> Mínimo de cartas que hay en el mazo.
    let numeroAleatorio = Math.floor(
      Math.random() * (maximo_cartas_mazo - minimo_cartas_mazo + 1) +
        minimo_cartas_mazo,
    ); // Número aleatorio almacenado.
    return numeroAleatorio;
  }
}
