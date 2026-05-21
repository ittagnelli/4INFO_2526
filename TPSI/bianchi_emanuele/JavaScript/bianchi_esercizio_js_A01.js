class Libro {
    // Costruttore per inizializzare le proprietà
    constructor(titolo, autore, anno) {
        this.titolo = titolo;
        this.autore = autore;
        this.anno = anno;
    }

    // Metodo per restituire le informazioni del libro formattate
    dettagli() {
        return `Titolo: "${this.titolo}", Autore: ${this.autore}, Anno: ${this.anno}`;
    }

    // Metodo statico per confrontare l'anno di due libri
    static comparareAnno(l1, l2) {
        if (l1.anno > l2.anno) {
            return l1;
        } else if (l2.anno > l1.anno) {
            return l2;
        } else {
            return "I libri sono stati pubblicati nello stesso anno.";
        }
    }
}

// --- Esempio di utilizzo pratico ---

// Creazione di due istanze (oggetti) della classe Libro
const libro1 = new Libro("Il Signore degli Anelli", "J.R.R. Tolkien", 1954);
const libro2 = new Libro("Harry Potter e la Pietra Filosofale", "J.K. Rowling", 1997);

// Test del metodo dettagli()
console.log(libro1.dettagli()); 
// Output: Titolo: "Il Signore degli Anelli", Autore: J.R.R. Tolkien", Anno: 1954

console.log(libro2.dettagli()); 
// Output: Titolo: "Harry Potter e la Pietra Filosofale", Autore: J.K. Rowling", Anno: 1997

// Test del metodo statico comparareAnno()
const piuRecente = Libro.comparareAnno(libro1, libro2);
console.log("Il libro più recente è:");
console.log(piuRecente.dettagli()); 
// Output: Titolo: "Harry Potter e la Pietra Filosofale", Autore: J.K. Rowling", Anno: 1997
