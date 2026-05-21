function ricercaProdotti(categoriaCercata) {
  // 1. Creazione della Map
  const catalogo = new Map();

  // 2. Popolamento della Map usando Map.set()
  catalogo.set("elettronica", [
    { nome: "Smartphone", prezzo: 500 },
    { nome: "Laptop", prezzo: 1200 }
  ]);

  catalogo.set("abbigliamento", [
    { nome: "T-shirt", prezzo: 20 },
    { nome: "Jeans", prezzo: 50 }
  ]);

  catalogo.set("alimentari", [
    { nome: "Pane", prezzo: 2 },
    { nome: "Latte", prezzo: 1.5 }
  ]);

  // 3. Ricerca della categoria
  // Map.has() verifica se la chiave esiste
  if (catalogo.has(categoriaCercata)) {
    // Map.get() restituisce il valore (l'array di prodotti)
    return catalogo.get(categoriaCercata);
  } else {
    return "Categoria non trovata.";
  }
}

// Esempio d'uso:
console.log(ricercaProdotti("elettronica"));
