function filtraLibriPerAnno(libri, annoRiferimento) {
  // Il metodo filter crea un nuovo array con i libri 
  // che hanno la proprietà 'anno' maggiore di quello fornito
  return libri.filter(libro => libro.anno > annoRiferimento);
}

// Esempio di utilizzo:
const catalogo = [
  { titolo: "Il nome della rosa", autore: "Umberto Eco", anno: 1980 },
  { titolo: "Il problema dei tre corpi", autore: "Liu Cixin", anno: 2008 },
  { titolo: "Dune", autore: "Frank Herbert", anno: 1965 },
  { titolo: "Circe", autore: "Madeline Miller", anno: 2018 }
];

const libriRecenti = filtraLibriPerAnno(catalogo, 2000);
console.log(libriRecenti);
