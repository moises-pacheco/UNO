import { Carta } from "./carta.js";
import { Cartas_Mazo } from "./cartas-mazo.js";
import { Partida } from "./partida.js";

export class Jugador {
  constructor(nombre) {
    this.nombre = nombre; // Nombre del jugador.
    this.cartas = []; // Crear un array de cartas para almacenar las cartas.
    this.carta_seleccionada = null;
    this.carta_previsualizacion = null;
    this.jugador_indice_carta = 0; // Con este indice podré identifica dónde está parado el jugador.
  }

  //Método para seleccionar carta:
  seleccionarCarta(carta_img, carta_mazo,cantidad_cartas, partida) {
    //COMPRUEBA LA CARTA.
    const moverCartas = (tecla) => {

      if (tecla.key.toLowerCase() === "r") {
        carta_mazo.entregarCartaJugador(this);
        return;
      }

      if (tecla.key.toLowerCase() === "a") {
        if (this.jugador_indice_carta <= 0) {
          this.jugador_indice_carta = 0; // Si quiere ir más atrás de la primera carta, lo lleva a la última carta.
          return; // Sal de la función para que no baje más.
        }

        this.jugador_indice_carta--; //Si no cumple la condición, le resta.
      }

      if (tecla.key.toLowerCase() === "d") {
        if (this.jugador_indice_carta >= this.cartas.length - 1) {
          this.jugador_indice_carta = this.cartas.length - 1; // Si quiere ir más alla de la longitud de las cartas, vuelve a la primera.
          return; // Sal de la función para que no suba más.
        }

        this.jugador_indice_carta++; //Si no cumple la condición, le suma.
      }

      if (tecla.key === "Enter") {
        this.carta_seleccionada = this.cartas[this.jugador_indice_carta]; //Guarda la carta seleccionada.
        this.lanzarCarta(partida);
      }

      this.carta_previsualizacion = this.cartas[this.jugador_indice_carta];
      carta_img.src = this.carta_previsualizacion.obtenerRutaImagen();
      cantidad_cartas.textContent = `${this.cartas.length} cartas` 
    };

    document.addEventListener("keydown", moverCartas);
  }

  //Método para que el jugador pueda lanzar una carta de su baraja.
  //Falta la última carta de la partida. -- PENDIENTE
  /**
   *
   * @param {Partida} partida
   */

  //1. Permite al jugador seleccionar una carta. [<- A, D ->]
  //2. Si la carta seleccionada no coincide con el color o no se puede utilizar, se bloquea.

  lanzarCarta(partida) {
    if (
      partida.getUltimaCarta().getColor() ===
        this.carta_seleccionada.getColor() ||
      partida.getUltimaCarta().getNumero() ===
        this.carta_seleccionada.getNumero()
    ) {
      partida.jugarCarta(this.carta_seleccionada); //El jugador juega la carta.
      this.cartas.splice(this.jugador_indice_carta, 1); //Se elimina dicha carta del mazo del jugador.-
      if(this.jugador_indice_carta >= this.cartas.length){
        this.jugador_indice_carta = this.cartas.length - 1; // Si el indice sobresale del array, vuelve a meterlo dentro.
      }
    } else {
      console.log("No puedes utilizar esta carta");
    }
  }

  //Método para que el jugador pueda recibir una carta del mazo.

  /**
   * @param {Carta} carta
   */

  recibirCarta(carta) {
    this.cartas.push(carta); // Recibe la carta y la agrega al array de cartas del jugador.
  }



}
