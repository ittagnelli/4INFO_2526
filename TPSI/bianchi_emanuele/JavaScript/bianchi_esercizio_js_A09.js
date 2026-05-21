// 1. Funzione fetchDati() che simula un'API asincrona
function fetchDati() {
  return new Promise((resolve, reject) => {
    console.log("Recupero dati in corso...");
    
    setTimeout(() => {
      // Simula un successo (puoi cambiare in false per testare l'errore)
      const successo = true; 
      
      if (successo) {
        resolve({ nome: "Mario", eta: 30 });
      } else {
        reject("Errore durante il recupero dei dati.");
      }
    }, 2000); // Ritardo di 2 secondi
  });
}

// 2. Funzione per invocare fetchDati con async/await e gestione errori
async function gestisciDati() {
  try {
    const dati = await fetchDati();
    console.log("Dati ricevuti:", dati);
  } catch (errore) {
    console.error("Si è verificato un errore:", errore);
  }
}

// Esecuzione
gestisciDati();
