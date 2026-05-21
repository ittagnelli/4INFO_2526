function filtraMultipliDiTre(numeri) {
  return numeri.filter(numero => numero % 3 === 0);
}

// Esempio di utilizzo:
const arrayOriginale = [1, 3, 5, 9, 12, 14, 18, 20];
const risultati = filtraMultipliDiTre(arrayOriginale);

console.log(risultati); // Output: [3, 9, 12, 18]
