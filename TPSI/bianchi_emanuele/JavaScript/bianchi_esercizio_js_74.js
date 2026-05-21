/*Realizzare un programma in JS che:
Usando classi e oggetti implementi una classe Automobile con 5 attributi e 3 metodi a vostra scelta
Istanzi 5 oggetti di tipo Automobile e per ciascuno richiamare i 3 metodi.
Consegnare su github il file con nome /cognome/_esercizio_js_56.js*/

class Automobile {
    constructor(marca, modello, anno, colore, velocita) {
        this.marca = marca;
        this.modello = modello;
        this.anno = anno;
        this.colore = colore;
        this.velocita = velocita;
    }
    accelera() {
        this.velocita += 10;
        console.log(this.modello + " accelera a " + this.velocita + " km/h");
    }
    frena() {
        this.velocita -= 10;
        console.log(this.modello + " rallenta a " + this.velocita + " km/h");
    }
    descrivi() {
        console.log(this.marca + " " + this.modello + " (" + this.anno + ") - Colore: " + this.colore);
    }
}

let auto1 = new Automobile("Fiat", "Panda", 2018, "Bianco", 50);
let auto2 = new Automobile("BMW", "Serie 3", 2020, "Nero", 80);
let auto3 = new Automobile("Audi", "A4", 2019, "Grigio", 70);
let auto4 = new Automobile("Tesla", "Model 3", 2022, "Rosso", 90);
let auto5 = new Automobile("Ford", "Focus", 2017, "Blu", 60);
auto1.descrivi();
auto1.accelera();
auto1.frena();
auto2.descrivi();
auto2.accelera();
auto2.frena();
auto3.descrivi();
auto3.accelera();
auto3.frena();
auto4.descrivi();
auto4.accelera();
auto4.frena();
auto5.descrivi();
auto5.accelera();
auto5.frena();