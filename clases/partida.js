import { Carta } from "./carta";

export class Partida {
  constructor(jugador, enemigo) {
    this.jugadores_partida = [jugador, enemigo]; // -> Se crea un array que reciba al jugador y al enemigo.
    this.cartas_partida = []; // -> Se crea el array vacío.
    this.cartas_partida.push(new Carta("8", "rojo", false, false)); // -> Se le agrega una carta por defecto para inicializar la partida.
  }

  /**
   *
   * @param {Carta} carta_jugador
   */

  //Método para agregar la carta del jugador.
  agregarCartaJugador(carta_jugador) {
    this.cartas_partida.push(carta_jugador);
  }

  //Método para obtener la cantidad de jugadores que están jugando al juego.
  getCantidadJugadores(){
    return this.jugadores_partida.length;
  }


}
