function elaboraPersone(jsonStrings) {
  // 1. Converte ogni stringa JSON in un oggetto JavaScript
  const persone = jsonStrings.map(jsonStr => JSON.parse(jsonStr));

  // 2. Ordina le persone per età (crescente)
  persone.sort((a, b) => a.età - b.età);

  // 3. Filtra le persone con età maggiore di 30 anni
  const over30 = persone.filter(persona => persona.età > 30);

  // Restituisce il risultato in formato JSON
  return JSON.stringify(over30);
}

// Esempio di utilizzo:
const input = [
  '{"nome": "Luca", "cognome": "Rossi", "età": 25}',
  '{"nome": "Anna", "cognome": "Verdi", "età": 42}',
  '{"nome": "Marco", "cognome": "Neri", "età": 35}'
];

console.log(elaboraPersone(input));
