// 1. Definiamo una stringa JSON che rappresenta un libro
const jsonLibro = '{"titolo": "Il nome della rosa", "autore": "Umberto Eco", "anno": 1980}';

// 2. Usiamo JSON.parse() per convertire la stringa in un oggetto JavaScript
const libroOggetto = JSON.parse(jsonLibro);

// 3. Usiamo il destructuring per estrarre titolo e autore
const { titolo, autore } = libroOggetto;

// 4. Stampiamo i risultati
console.log(`Titolo: ${titolo}`);
console.log(`Autore: ${autore}`);
