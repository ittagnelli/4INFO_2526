const applicaSconto = (prodotti) => {
  return prodotti.map(({ nome, prezzo, ...resto }) => {
    // Destructuring per estrarre nome e prezzo
    // Spread operator per creare un nuovo oggetto con il prezzo aggiornato
    return {
      ...resto,
      nome,
      prezzo: prezzo * 0.9 // Applica lo sconto del 10%
    };
  });
};

// Esempio di utilizzo:
const inventario = [
  { nome: "Smartphone", prezzo: 500, categoria: "Elettronica" },
  { nome: "Libro", prezzo: 20, categoria: "Cultura" }
];

const inventarioScontato = applicaSconto(inventario);
console.log(inventarioScontato);
