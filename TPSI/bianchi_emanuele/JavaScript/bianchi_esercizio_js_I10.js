/**
 * Ordina un array di oggetti per età (crescente) 
 * e per nome (alfabetico) in caso di parità.
 */
function ordinaPersone(persone) {
  // Copiamo l'array con map() per evitare di modificare l'originale
  return persone.map(p => p).sort((a, b) => {
    // 1. Confronto per età
    if (a.eta !== b.eta) {
      return a.eta - b.eta;
    }
    // 2. Se le età sono uguali, confronto per nome
    return a.nome.localeCompare(b.nome);
  });
}

// Esempio d'uso:
const lista = [
  { nome: "Marco", eta: 25 },
  { nome: "Anna", eta: 22 },
  { nome: "Luca", eta: 25 },
  { nome: "Giulia", eta: 22 }
];

const risultato = ordinaPersone(lista);
console.log(risultato);
