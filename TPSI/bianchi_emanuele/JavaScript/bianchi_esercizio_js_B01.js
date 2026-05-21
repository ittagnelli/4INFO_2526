// Esempio di input
let numero = 42.5;
let stringa = "  ";

// 1. Verifica se il numero è un intero o un decimale
if (Number.isInteger(numero)) {
    console.log("Il numero è un intero.");
} else {
    console.log("Il numero è un decimale.");
}

// 2. Controlla se la stringa è vuota (usando trim() per ignorare gli spazi)
if (stringa.trim() === "") {
    console.log("La stringa è vuota.");
} else {
    console.log("La stringa non è vuota.");
}

// 3. Stampa il tipo di dato di ciascun input
console.log("Tipo del primo input:", typeof numero);
console.log("Tipo del secondo input:", typeof stringa);
