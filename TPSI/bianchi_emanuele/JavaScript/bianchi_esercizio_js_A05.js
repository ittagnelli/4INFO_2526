// 1. Crea una Map che memorizza il nome di un prodotto e il suo prezzo
const prodotti = new Map();
prodotti.set("Laptop", 1000);
prodotti.set("Smartphone", 500);
prodotti.set("Tablet", 300);

// 2. Funzione che applica uno sconto del 10% e restituisce un nuovo Map
function applicaSconto(mappaOriginale) {
  const mappaScontata = new Map();
  
  mappaOriginale.forEach((prezzo, nome) => {
    const prezzoScontato = prezzo * 0.9; // Applica lo sconto del 10%
    mappaScontata.set(nome, prezzoScontato);
  });
  
  return mappaScontata;
}

const prodottiScontati = applicaSconto(prodotti);

// 3. Crea un Set per memorizzare i nomi dei prodotti unici
const nomiUnici = new Set();
prodotti.forEach((prezzo, nome) => {
  nomiUnici.add(nome);
});

// Test dei risultati
console.log("Prodotti Originali:", prodotti);
console.log("Prodotti Scontati (10%):", prodottiScontati);
console.log("Nomi Prodotti (Set):", nomiUnici);
