// Definizione della classe base
class Animale {
  constructor(nome) {
    this.nome = nome;
  }

  saluta() {
    console.log(`Ciao, io sono ${this.nome}!`);
  }
}

// Definizione della classe derivata che estende Animale
class Cane extends Animale {
  constructor(nome) {
    // Chiama il costruttore della classe genitore
    super(nome);
  }

  abbaia() {
    console.log("Bau bau!");
  }
}

// Creazione di un'istanza di Cane
const mioCane = new Cane("Fido");

// Chiamata ai metodi
mioCane.saluta(); // Metodo ereditato da Animale
mioCane.abbaia(); // Metodo specifico di Cane
