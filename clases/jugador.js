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

  /**
   * @param {Partida} partida
   * @param {HTMLImageElement} carta_img
   */

  //Método para seleccionar carta:
  seleccionarCarta(carta_img, partida) {
    const moverCartas = (tecla) => {
      if (tecla.key.toLowerCase() === "a") {
        if (this.jugador_indice_carta <= 0) {
          this.jugador_indice_carta = this.cartas.length - 1; // Si quiere ir más atrás de la primera carta, lo lleva a la última carta.
        }
        console.log(this.jugador_indice_carta);
        console.log(this.cartas.length);
        this.jugador_indice_carta--;
      }

      if (tecla.key.toLowerCase() === "d") {
        if (this.jugador_indice_carta == this.cartas.length - 1) {
          this.jugador_indice_carta = -1; // Si quiere ir más alla de la longitud de las cartas, vuelve a la primera.
        }
        console.log(this.jugador_indice_carta);
        console.log(this.cartas.length);
        this.jugador_indice_carta++;
      }

      if (tecla.key === "Enter") {
        this.carta_seleccionada = this.cartas[this.jugador_indice_carta]; //Guarda la carta seleccionada.
        this.lanzarCarta(partida);
      }

      this.carta_previsualizacion = this.cartas[this.jugador_indice_carta];
      carta_img.src = this.carta_previsualizacion.obtenerRutaImagen();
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
    if(partida.getUltimaCarta().getColor() === this.carta_seleccionada.getColor() || 
       partida.getUltimaCarta().getNumero() === this.carta_seleccionada.getNumero()
  ){
    partida.jugarCarta(this.carta_seleccionada); //El jugador juega la carta.
    this.cartas.splice(this.jugador_indice_carta,1); //Se elimina dicha carta del mazo del jugador.
  }else{
    console.log("No puedes utilizar esta carta");
  }
  }

  //JSDoc
  /**
   * Dice explícitamente que la variable carta_mazo es un dato de tipo Cartas_Mazo
   * @param {Cartas_Mazo} carta_mazo
   */

  //Método para que el jugador pueda robar una carta del mazo.
  //Falta la última carta de la partida. -- PENDIENTE
  robarCarta(carta_mazo) {
    //Si el color que está en la partida no la tiene el jugador, tiene que robar.
    let longitud_maxima_mazo = carta_mazo.cartas.length; // -> El máximo de cartas que tiene el mazo.
    let longitud_minima_mazo = 1; // -> El mínimo de cartas que tiene el mazo.
    let numero_random = Math.floor(
      Math.random() * (longitud_maxima_mazo - longitud_minima_mazo + 1) +
        longitud_minima_mazo,
    ); // -> Un número aleatorio para obtener una carta de ese mazo.

    // Al mazo de cartas que tiene el jugador, se le agregará una nueva carta de manera aleatoria del mazo del tablero.
    this.cartas.push(carta_mazo.cartas[numero_random]);

    console.log(`Se ha agregado una nueva carta al jugador: ${this.nombre}`);
    console.log(
      `Cantidad de cartas que tiene el jugador ${this.nombre} son: ${this.cartas.length}`,
    );
  }

  //Método para que el jugador pueda recibir una carta del mazo.

  /**
   * @param {Carta} carta
   */

  recibirCarta(carta) {
    this.cartas.push(carta); // Recibe la carta y la agrega al array de cartas del jugador.
  }
}
