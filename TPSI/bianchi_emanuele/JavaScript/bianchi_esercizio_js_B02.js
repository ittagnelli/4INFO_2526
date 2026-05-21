function formattaStringa(testo) {
  if (!testo) return ""; // Gestisce il caso di stringa vuota

  // Prende il primo carattere e lo rende maiuscolo
  const primaLettera = testo.charAt(0).toUpperCase();

  // Prende il resto della stringa e lo rende minuscolo
  const restoDellaStringa = testo.slice(1).toLowerCase();

  return primaLettera + restoDellaStringa;
}

// Esempio di utilizzo:
console.log(formattaStringa("jAVaSCRIPT")); // Output: "Javascript"
console.log(formattaStringa("mela"));       // Output: "Mela"
