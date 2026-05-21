import { min } from "three/tsl";
import { Jugador } from "./jugador";
import { Partida } from "./partida";

export class Enemigo extends Jugador {
  constructor(nombre, cartas) {
    super(nombre, cartas);
  }

  // Método para que el enemigo seleccione la carta de manera aleatoria.
  seleccionarCarta() {
    let carta_seleccionada = this.cartas[this.generarNumeroAleatorioParaCartas]; // -> Selecciona una carta de manera aleatoria.
    this.carta_seleccionada = carta_seleccionada; // -> Almacena la carta seleccionada en los atributos.
  }

  /**
   *
   * @param {Partida} partida
   */

  // Método para que el enemigo lance la carta.
  lanzarCarta(partida) {
    partida.jugarCarta(this.carta_seleccionada);
  }

  generarNumeroAleatorioParaCartas() {
    let maximo_cartas = this.cartas.length; // Máximo de cartas del enemigo;
    let minimo_cartas = 0; //Minimo de cartas del enemigo.
    let numeroAleatorio = Math.floor(
      Math.random() * (maximo_cartas - minimo_cartas + 1) + minimo_cartas,
    ); // -> Número aleatorio.
    return numeroAleatorio;
  }

  //1. seleccionar una carta de manera aleatoria.
  //2. lanzar la carta de manera aleatoria.
}
