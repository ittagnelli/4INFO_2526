function calcolaOperazioniArray(numeri) {
  // Calcola la somma utilizzando Array.reduce()
  const somma = numeri.reduce((acc, curr) => acc + curr, 0);

  // Calcola la media utilizzando la somma e Array.length
  const media = numeri.length > 0 ? somma / numeri.length : 0;

  return {
    somma: somma,
    media: media
  };
}

// Esempio di utilizzo:
const dati = [10, 20, 30, 40];
const risultato = calcolaOperazioniArray(dati);

console.log("Somma:", risultato.somma); // 100
console.log("Media:", risultato.media); // 25
