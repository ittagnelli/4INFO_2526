/*Realizzare un programma in JS che:
implementi una classe Orario:
con 3 attributi che rappresentano ciascuno un orario (h/m/s)
con un metodo che preso come parametro un oggetto di tipo Orario restituisca:
il numero di ms che separa i due orari
il numero di secondi che separa i due orari
il numero di minuti che separa i due orari
il numero di ore che separa i due orari
fornisca il main che:
verifichi il corretto funzionamento della funzione richiesta stampandone il risultato sulla console
invochi la funzione almeno 2 volte con parametri differenti
Consegnare su github il file con nome /cognome/_esercizio_js_76.js*/

class Orario {
    constructor(h, m, s) {
        this.h = h;
        this.m = m;
        this.s = s;
    }
    toSecondi() {
        return this.h * 3600 + this.m * 60 + this.s;
    }
    differenza(orario2) {

        let sec1 = this.toSecondi();
        let sec2 = orario2.toSecondi();
        let diffSecondi = Math.abs(sec1 - sec2);
        let diffMs = diffSecondi * 1000;
        let diffMinuti = diffSecondi / 60;
        let diffOre = diffSecondi / 3600;
        return {
            millisecondi: diffMs,
            secondi: diffSecondi,
            minuti: diffMinuti,
            ore: diffOre
        };
    }
}

let o1 = new Orario(10, 30, 0);
let o2 = new Orario(12, 0, 0);
let risultato1 = o1.differenza(o2);
console.log("Differenza 1:");
console.log(risultato1);
let o3 = new Orario(8, 15, 30);
let o4 = new Orario(9, 45, 15);
let risultato2 = o3.differenza(o4);
console.log("Differenza 2:");
console.log(risultato2);