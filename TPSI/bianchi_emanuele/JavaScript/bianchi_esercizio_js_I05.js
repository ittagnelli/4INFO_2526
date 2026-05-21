// Creazione dell'oggetto libro iniziale
const libro = {
  titolo: "Il Signore degli Anelli",
  autore: "J.R.R. Tolkien",
  anno: 1954,
  genere: "Fantasy",
  
  // Funzione per modificare il genere
  cambiaGenere: function(nuovoGenere) {
    // Uso di Object.assign() per aggiornare la proprietà genere
    Object.assign(this, { genere: nuovoGenere });
    return `Il nuovo genere del libro è: ${this.genere}`;
  }
};

// Esempio di utilizzo
console.log(libro.genere); // Output: Fantasy
console.log(libro.cambiaGenere("Avventura")); // Output: Il nuovo genere del libro è: Avventura
console.log(libro.genere); // Output: Avventura
