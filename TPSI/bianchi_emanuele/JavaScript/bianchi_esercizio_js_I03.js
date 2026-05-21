// 1. Crea una Map per nomi e voti
const registroStudenti = new Map();

// 2. Aggiungi almeno 5 studenti con Map.set()
registroStudenti.set("Alice", 28);
registroStudenti.set("Bruno", 24);
registroStudenti.set("Carla", 30);
registroStudenti.set("Dario", 28);
registroStudenti.set("Elena", 22);

// 3. Usa un ciclo for...of per stampare nomi e voti
console.log("Elenco Studenti:");
for (const [nome, voto] of registroStudenti) {
    console.log(`${nome}: ${voto}`);
}

// 4. Crea un Set con i voti unici degli studenti
const votiUnici = new Set();

for (const [nome, voto] of registroStudenti) {
    // Uso opzionale di Map.has() e Map.get() come da lista metodi
    if (registroStudenti.has(nome)) {
        const votoStudente = registroStudenti.get(nome);
        votiUnici.add(votoStudente);
    }
}

console.log("\nVoti unici registrati:");
console.log(votiUnici);
