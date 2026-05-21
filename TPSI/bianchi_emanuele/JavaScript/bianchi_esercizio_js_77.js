/*Realizzare un programma in JS che:
implementi una classe Fibonacci che:
implementi un metodo che calcoli e restituisca l'ennesimo numero della successione di Fibonacci
fornisca il main che:
verifichi il corretto funzionamento della funzione richiesta stampandone il risultato sulla console
invochi la funzione almeno 5 volte con parametri differenti
Consegnare su github il file con nome /cognome/_esercizio_js_77.js*/

class Fibonacci {
    calcola(n) {
        if (n <= 0) return 0;
        if (n === 1) return 1;
        let a = 0;
        let b = 1;
        let risultato;
        for (let i = 2; i <= n; i++) {
            risultato = a + b;
            a = b;
            b = risultato;
        }
        return risultato;
    }
}

let fib = new Fibonacci();
console.log("F(0) =", fib.calcola(0));
console.log("F(1) =", fib.calcola(1));
console.log("F(5) =", fib.calcola(5));
console.log("F(10) =", fib.calcola(10));
console.log("F(15) =", fib.calcola(15));