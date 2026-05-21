// Classe base Persona
class Persona {
  constructor(nome, cognome) {
    this.nome = nome;
    this.cognome = cognome;
  }

  saluta() {
    return `Ciao, sono ${this.nome} ${this.cognome}.`;
  }
}

// Classe Studente che estende Persona
class Studente extends Persona {
  constructor(nome, cognome, voti = []) {
    // Richiamo il costruttore della classe genitore
    super(nome, cognome);
    this.voti = voti;
  }

  mediaVoti() {
    if (this.voti.length === 0) return 0;
    
    // Utilizzo di Array.reduce() per calcolare la somma
    const somma = this.voti.reduce((acc, voto) => acc + voto, 0);
    return somma / this.voti.length;
  }
}
