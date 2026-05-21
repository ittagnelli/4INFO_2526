/*Realizzare un programma in JS:
implementi una classe Orario che:
rappresenta un orario in formato (h/m/s)
fornisca un metodo che presi in ingresso due oggetti di tipo Orario restituisca l'oggetto Orario minore dei tre
fornisca il main che:
verifichi il corretto funzionamento della funzione richiesta stampandone il risultato sulla console
invochi la funzione almeno 2 volte con parametri differenti
Consegnare su github il file con nome /cognome/_esercizio_js_78.js*/

class Orario {
    constructor(h, m, s) {
        this.h = h;
        this.m = m;
        this.s = s;
    }
    toSecondi() {
        return this.h * 3600 + this.m * 60 + this.s;
    }
    static minore(o1, o2) {
        if (o1.toSecondi() < o2.toSecondi()) {
            return o1;
        } else {
            return o2;
        }
    }
    stampa() {
        console.log(this.h + ":" + this.m + ":" + this.s);
    }
}

let o1 = new Orario(10, 30, 0);
let o2 = new Orario(9, 45, 0);
let min1 = Orario.minore(o1, o2);
console.log("Orario minore (test 1):");
min1.stampa();
let o3 = new Orario(14, 0, 10);
let o4 = new Orario(14, 0, 5);
let min2 = Orario.minore(o3, o4);
console.log("Orario minore (test 2):");
min2.stampa();