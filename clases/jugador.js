import { Carta } from "./carta";
import { Cartas_Mazo } from "./cartas-mazo";
import { Partida } from "./partida";

export class Jugador {
  constructor(nombre, cartas) {
    this.nombre = nombre; // Nombre del jugador.
    this.cartas = []; // Crear un array de cartas para almacenar las cartas.
    this.carta_seleccionada = null;
  }




  //Método para seleccionar carta:
  seleccionarCarta(){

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
    console.log("qué carta quieres lanzar?"); // -> Le pregunta al jugador.
    let carta_posicion = 0; // -> Se inicializa una variable para saber la posición de la iteración.
    this.cartas.forEach(carta =>{
      console.log(`Posición: ${carta_posicion}, Carta: ${carta.getCarta()}`); // -> Muestra por pantalla las cartas que tiene el jugador.
      carta_posicion++; // -> Se le suma +1 a la variable carta_posicion.
    })

    partida.jugarCarta();

    console.log("El jugador lanza la carta.");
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
    let numero_random = Math.floor(Math.random() * (longitud_maxima_mazo - longitud_minima_mazo + 1) + longitud_minima_mazo); // -> Un número aleatorio para obtener una carta de ese mazo.

    // Al mazo de cartas que tiene el jugador, se le agregará una nueva carta de manera aleatoria del mazo del tablero.
    this.cartas.push(carta_mazo.cartas[numero_random]);
    
    console.log(`Se ha agregado una nueva carta al jugador: ${this.nombre}`);
    console.log(`Cantidad de cartas que tiene el jugador ${this.nombre} son: ${this.cartas.length}`);
    
  }

  //Método para que el jugador pueda recibir una carta del mazo.

  /**
   * @param {Carta} carta 
   */

  recibirCarta(carta){
    this.cartas.push(carta); // Recibe la carta y la agrega al array de cartas del jugador.
  }
}
