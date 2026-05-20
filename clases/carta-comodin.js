export class Cartas_Comodin {
  nombres = ["Más cuatro", "Cambio de color"]; // Nombres soportados 

  constructor(nombre, es_mas_cuatro, es_cambio_color) {
    // Si la carta tiene los dos comodines, salta error.
    if (es_mas_cuatro == true && es_cambio_color == true) {
      throw new Error("No existe una carta que tenga los dos comodines");
    }

    // Si la carta tiene un nombre que no coincide, no se puede crear la carta.
    if(!this.nombres.includes("Más cuatro") || !this.nombres.includes("Cambio de color")){
        throw new Error(`No puedes crear una carta comodín con el nombre de: ${nombre}`);
    }

    //Asigna los atributos.
    this.nombre = nombre;
    this.es_mas_cuatro = es_mas_cuatro;
    this.es_cambio_color = es_cambio_color;
  }
}
