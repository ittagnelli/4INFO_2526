const elaboraPersone = (persone) => {
  return persone
    // 1. Filtra le persone con più di 18 anni
    .filter(persona => persona.età > 18)
    
    // 2. Ordina per età in ordine crescente
    .sort((a, b) => a.età - b.età)
    
    // 3. Restituisce solo nome e cognome
    .map(persona => ({
      nome: persona.nome,
      cognome: persona.cognome
    }));
};

// Esempio di utilizzo:
const dati = [
  { nome: "Marco", cognome: "Rossi", età: 25 },
  { nome: "Anna", cognome: "Verdi", età: 17 },
  { nome: "Luca", cognome: "Bianchi", età: 20 }
];

console.log(elaboraPersone(dati));
