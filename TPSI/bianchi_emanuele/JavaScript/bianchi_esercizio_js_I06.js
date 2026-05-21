// 1. Crea un array di oggetti con nome ed età
const persone = [
  { nome: "Alice", eta: 30 },
  { nome: "Bob", eta: 25 },
  { nome: "Charlie", eta: 35 }
];

// 2. Scrivi una funzione che ordina l'array in ordine crescente di età
function ordinaPerEta(arrayPersone) {
  // Il metodo sort() modifica l'array originale
  return arrayPersone.sort((a, b) => a.eta - b.eta);
}

// Esecuzione e visualizzazione del risultato
console.log(ordinaPerEta(persone));
