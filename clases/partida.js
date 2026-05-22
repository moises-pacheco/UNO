import { Carta } from "./carta.js";

export class Partida {
  constructor(jugador, enemigo, carta_partida, color_indicador) {
    this.jugadores_partida = [jugador, enemigo]; // -> Se crea un array que reciba al jugador y al enemigo.
    this.cartas_partida = []; // -> Se crea el array vacío.
    this.cartas_partida.push(new Carta(8, "rojo", false, false)); // -> Se le agrega una carta por defecto para inicializar la partida.
    this.img_carta_partida = carta_partida;
    this.color_indicador = color_indicador; // -> El elemento del HTML que indica el color de la partida.
  }

  /**
   *
   * @param {Carta} carta_jugador
   */

  //Método para agregar la carta del jugador.
  jugarCarta(carta_jugador) {
    this.cartas_partida.push(carta_jugador); // -> Agrega la carta del jugador
    this.img_carta_partida.src = carta_jugador.obtenerRutaImagen(); // -> Agrega la imágen de la carta colocada.

    //Cambia color de el bombillo que indica el color.
    this.cambiar_color_indicador(carta_jugador);
  }

  cambiar_color_indicador(carta_jugador) {
    switch (carta_jugador.getColor()) {
      case "rojo":
        this.color_indicador.style.backgroundColor = "#ff0000";
        break;
      case "amarillo":
        this.color_indicador.style.backgroundColor = "#ffeb3b";
        break;
      case "azul":
        this.color_indicador.style.backgroundColor = "#1565c0";

        break;
      case "verde":
        this.color_indicador.style.backgroundColor = "#4caf50";
        break;
    }
  }

  //Método para obtener la cantidad de jugadores que están jugando al juego.
  getCantidadJugadores() {
    return this.jugadores_partida.length;
  }

  getUltimaCarta() {
    return this.cartas_partida[this.cartas_partida.length - 1]; //Devuelve la última carta.
  }

  getJugadoresPartida(){
    return this.jugadores_partida;
  }
}
