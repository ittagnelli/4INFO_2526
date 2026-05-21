/* Esercizio 72
scrivere un programma in JS che:
1. implementi una funzione confronta OBJ che confronta due oggetti e restituisce true se sono uguali e false in
caso contrario
2. scrivere un main che definisce i due seguenti oggetti
let studente = new Studente("Mario", 4);
let docente = new Docente("Mario", 4);
e li confronta utilizzando la funzione confronta OBJ*/

// cognome_esercizio_js_72.js

// classe Studente
class Studente {
    constructor(nome, classe) {
        this.nome = nome;
        this.classe = classe;
    }
}

// classe Docente
class Docente {
    constructor(nome, classe) {
        this.nome = nome;
        this.voto = classe;
    }
}

function confrontaOBJ(obj1, obj2) {

    let chiavi1 = Object.keys(obj1);
    let chiavi2 = Object.keys(obj2);

    if (chiavi1.length !== chiavi2.length) {
        return false;
    }

    for (let key of chiavi1) {
        if (obj1[key] !== obj2[key]) {
            return false;
        }
    }

    return true;
}

let studente = new Studente("Mario", 4);
let docente = new Docente("Mario", 4);

let risultato = confrontaOBJ(studente, docente);

console.log("Sono uguali?", risultato);