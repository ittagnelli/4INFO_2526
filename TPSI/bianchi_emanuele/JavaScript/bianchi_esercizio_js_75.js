/*Realizzare un programma in JS:
Usando classi e oggetti implementi tre classi: Animale, Automobile, Poligono, ognuna con 2 metodi diversi e 3 attributi diversi
Ogni classe deve contenere un metodo, oltre ai tre, che si chiama enumera() e deve stampare sulla console tutti i nomi degli attributi dell'oggetto stesso
Istanziare 2 oggetti per ciascuna classe, e su ognuno richiamare il metodo enumera()
Consegnare su github il file con nome /cognome/_esercizio_js_75.js*/
// cognome_esercizio_js_75.js

class Animale {
    constructor(nome, specie, eta) {
        this.nome = nome;
        this.specie = specie;
        this.eta = eta;
    }
    verso() {
        console.log(this.nome + " fa un verso");
    }
    muovi() {
        console.log(this.nome + " si muove");
    }
    enumera() {
        console.log("Attributi Animale:");
        for (let key in this) {
            if (typeof this[key] !== "function") {
                console.log(key);
            }
        }
        console.log("-------------------");
    }
}

class Automobile {
    constructor(marca, modello, velocita) {
        this.marca = marca;
        this.modello = modello;
        this.velocita = velocita;
    }
    accelera() {
        console.log(this.modello + " accelera");
    }
    frena() {
        console.log(this.modello + " frena");
    }
    enumera() {
        console.log("Attributi Automobile:");
        for (let key in this) {
            if (typeof this[key] !== "function") {
                console.log(key);
            }
        }
        console.log("-------------------");
    }
}

class Poligono {
    constructor(lati, lunghezza, nome) {
        this.lati = lati;
        this.lunghezza = lunghezza;
        this.nome = nome;
    }
    perimetro() {
        console.log("Perimetro:", this.lati * this.lunghezza);
    }
    descrivi() {
        console.log("Poligono:", this.nome);
    }
    enumera() {
        console.log("Attributi Poligono:");
        for (let key in this) {
            if (typeof this[key] !== "function") {
                console.log(key);
            }
        }
        console.log("-------------------");
    }
}


let a1 = new Animale("Leo", "Leone", 5);
let a2 = new Animale("Milo", "Gatto", 2);
let auto1 = new Automobile("Fiat", "Panda", 50);
let auto2 = new Automobile("BMW", "X5", 80);
let p1 = new Poligono(4, 10, "Quadrato");
let p2 = new Poligono(3, 6, "Triangolo");
a1.enumera();
a2.enumera();
auto1.enumera();
auto2.enumera();
p1.enumera();
p2.enumera();