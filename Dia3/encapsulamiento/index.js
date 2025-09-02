/*

Encapsulamiento
Significa ocultar los detalles internos de un objeto
y exponer solo lo necesario.

*/
class Persona{
    #nombre;
    #edad//Propiedad privada
    constructor(nombre,edad){
        this.nombre = nombre;
        this.#edad = edad; 
    }
    //Constructor vacio
    constructor(){}
}