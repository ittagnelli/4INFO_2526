function dividiPerDue(input) {
  try {
    // Verifica se l'input non è un numero valido
    if (isNaN(input)) {
      throw new Error("L'input non è un numero valido.");
    }

    // Esegue la divisione se l'input è valido
    return input / 2;
  } catch (error) {
    // Gestisce l'errore se l'input non è numerico
    return error.message;
  }
}

// Esempi di utilizzo:
console.log(dividiPerDue(10)); // Output: 5
console.log(dividiPerDue("ciao")); // Output: L'input non è un numero valido.
