function verificaTipo(variabile) {
  const tipo = typeof variabile;

  if (tipo !== "undefined") {
    console.log("Il tipo di dato è " + tipo);
  } else {
    console.log("Non è un tipo valido");
  }
}

// Esempi di utilizzo:
verificaTipo(10);          // Il tipo di dato è number
verificaTipo("Ciao");      // Il tipo di dato è string
verificaTipo(undefined);   // Non è un tipo valido
