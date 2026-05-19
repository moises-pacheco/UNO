 export class Carta{

    //Atributos 
    colores = ["rojo", "amarillo", "verde", "azul"];
    numeros = [0,1,2,3,4,5,6,7,8,9];


    constructor(numero, color, reversa, bloqueo){

            //Si el color asignado no está en el array colores, no se puede generar el objeto.
            if(!this.colores.includes(color)){
                throw new Error(`No se puede crear el objeto porque '${color}' no existe como color.`);
            }

            //Si el numero asignado no está en el array de numeros, no se puede generar el objeto.
            if(!this.numeros.includes(numero)){
                throw new Error(`No se puede crear el objeto porque '${numero}' no existe como carta.`);
            }

            //Si reversa y bloqueo están activos al mismo tiempo, no se peude crear un objeto ya que no existe una carta que haga esas dos cosas al mismo tiempo.
            if(reversa == true && bloqueo == true){
                throw new Error(`No existe una carta que tenga 'reversa' y 'bloqueo' al mismo tiempo.`);
            }

            this.color = color;
            this.numero = numero;
            this.reversa = reversa;
            this.bloqueo = bloqueo;
        }
    }