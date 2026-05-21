/**
 * Funzione che formatta le info di un prodotto da una stringa JSON
 * @param {string} jsonProdotto - Stringa in formato JSON
 * @returns {string} - Stringa formattata
 */
function formattaProdotto(jsonProdotto) {
    // Trasforma la stringa JSON in un oggetto JavaScript
    const prodotto = JSON.parse(jsonProdotto);

    // Estrae le proprietà
    const { nome, categoria, prezzo } = prodotto;

    // Restituisce la stringa formattata
    return `Prodotto: ${nome} | Categoria: ${categoria} | Prezzo: €${prezzo.toFixed(2)}`;
}

// --- ESEMPIO DI UTILIZZO ---

const datiEsempio = {
    nome: "Laptop XPS",
    categoria: "Elettronica",
    prezzo: 1299.99
};

// Creiamo una stringa JSON (come richiesto dai metodi indicati)
const stringaJSON = JSON.stringify(datiEsempio);

// Chiamata alla funzione
console.log(formattaProdotto(stringaJSON));
// Output: "Prodotto: Laptop XPS | Categoria: Elettronica | Prezzo: €1299.99"
