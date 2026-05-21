function formattaPersona(persona) {
  // Utilizzo di Object.keys() per dimostrare l'estrazione delle chiavi (anche se non strettamente necessario per il calcolo)
  const chiavi = Object.keys(persona);
  
  const nome = persona.nome;
  const cognome = persona.cognome;
  const dataNascitaStr = persona.dataDiNascita; // Formato "YYYY-MM-DD"

  // Utilizzo di String.split() per separare anno, mese e giorno
  const partiData = dataNascitaStr.split("-");
  const annoNascita = parseInt(partiData[0]);
  const meseNascita = parseInt(partiData[1]) - 1; // I mesi in JS sono 0-indexed (0 = Gennaio)
  const giornoNascita = parseInt(partiData[2]);

  // Utilizzo di Date() per ottenere la data corrente e quella di nascita
  const oggi = new Date();
  const dataNascita = new Date(annoNascita, meseNascita, giornoNascita);

  // Calcolo dell'età utilizzando getFullYear(), getMonth() e getDate()
  let eta = oggi.getFullYear() - dataNascita.getFullYear();
  const meseCorrente = oggi.getMonth();
  const giornoCorrente = oggi.getDate();

  // Verifica se il compleanno è già avvenuto quest'anno
  if (meseCorrente < meseNascita || (meseCorrente === meseNascita && giornoCorrente < giornoNascita)) {
    eta--;
  }

  return `${nome} ${cognome}, Età: ${eta}`;
}

// Esempio di utilizzo:
const utente = {
  nome: "Mario",
  cognome: "Rossi",
  dataDiNascita: "1990-05-21"
};

console.log(formattaPersona(utente));
