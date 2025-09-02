/*
Herencia:
Permite reutilizar codigo creado clases hijas
a partir de una clase padre

en JS se logra mediante extends
*/
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    hacerSonido() {
        prompt(`${this.nombre} hace un sonido!`)
    }

}
class Perro extends Animal {
    constructor(nombre) {
        super(nombre);
    }
}
const perro1 = new Perro("Antonella");
perro1.hacerSonido();
