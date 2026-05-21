function confrontaOggetti(obj1, obj2) {
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  // Se hanno un numero diverso di proprietà, non possono essere uguali
  if (keys1.length !== keys2.length) {
    return false;
  }

  // Verifica che ogni proprietà di obj1 sia uguale a quella di obj2
  return keys1.every(key => obj1[key] === obj2[key]);
}

// Esempio d'uso:
const libroA = { titolo: "Il nome della rosa", autore: "Umberto Eco", anno: 1980 };
const libroB = { titolo: "Il nome della rosa", autore: "Umberto Eco", anno: 1980 };
const libroC = { titolo: "1984", autore: "George Orwell", anno: 1949 };

console.log(confrontaOggetti(libroA, libroB)); // true
console.log(confrontaOggetti(libroA, libroC)); // false
