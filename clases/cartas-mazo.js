import { Carta } from "./carta.js";
import { Cartas_Comodin } from "./carta-comodin.js";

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
      //Bucle para repartir 7 cartas en cada iteración.
      for (let y = 0; i <= 7; i++) {
        jugadores_partida[i].cartas.push(new this.cartas[generarNumeroAleatorioParaPosicionDeCartas()]()); //Me devuelve una carta aleatoria y se la asigna al jugador.
      }
    }
  }



  //Método para generar número aleatorio entre las cartas del mazo.
  generarNumeroAleatorioParaPosicionDeCartas(){
    let maximo_cartas_mazo = this.cartas.length; // -> Máximo de cartas que hay en el mazo.
    let minimo_cartas_mazo = 1; // -> Mínimo de cartas que hay en el mazo.
    let numeroAleatorio = Math.floor(Math.random() * (maximo_cartas_mazo - minimo_cartas_mazo + 1) + minimo_cartas_mazo); // Número aleatorio almacenado.
    return numeroAleatorio;
  }
}
