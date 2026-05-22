import { Jugador } from "./jugador.js";
import { Partida } from "./partida.js";

export class Enemigo extends Jugador {
  constructor(nombre) {
    super(nombre);
  }

  /**
   * @param {Partida} partida
   * @returns {boolean}
   */
  lanzarCarta(partida) {
    const ultimaCarta = partida.getUltimaCarta();

    // Busca la primera carta válida
    for (let i = 0; i < this.cartas.length; i++) {
      const carta = this.cartas[i];
      if (
        ultimaCarta.getColor() === carta.getColor() ||
        ultimaCarta.getNumero() === carta.getNumero()
      ) {
        partida.jugarCarta(carta);
        this.cartas.splice(i, 1);
        return true; // Jugó con éxito
      }
    }

    return false; // No pudo jugar ninguna carta
  }
}