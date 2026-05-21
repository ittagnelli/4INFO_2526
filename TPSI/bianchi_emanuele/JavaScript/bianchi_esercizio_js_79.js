/*Π
Realizzare un programma in JS:
realizzi una classe per un oggetto Automobile
L'automobile è caratterizzata da:
Π persone a bordo (un valore compreso tra 0 e 5)
velocità (un valore intero compreso tra 0 e 180)
rapporto di velocità (un valore intero tra 1 e 6)
on/off
Scrivere tutti i metodi che implementano le seguenti funzionalità
impostare il numero di persone a bordo (non posso modificare il numero di persone se velocità e > 0 )
impostare la velocità: posso inserire un valore qualsiasi, compreso tra 0 e 180, ma che non superi di 30 km/h in eccesso o in difetto la velocità attuale
aumenta rapporto di velocità: cambia la marcia, crescendo di 1 (non posso però superare il valore massimo)
diminuisce rapporto di velocità: cambia la marcia, scalando di 1 (non posso però superare il valore minimo)
pulsante ON/OFF (se Automobile è accesa si spegne, se Automobile è spenta si accende)
Note:
Le variazioni di velocità e marcia sono consentite solo se l'auto è accesa.
Dopo ogni operazione, sullo schermo occorre visualizzare lo stato attuale dell'automobile (persone, velocità, marcia, on/off), tramite apposito metodo
fornisca il main che:
verifichi il corretto funzionamento della classe Automobile instanziandone un oggetto e richiamando tutti
i metodi in modo opportuno, in modo da verificare tutte le possibili combinazioni di funzionamento
L'output è gestito solo dal main
Consegnare su github il file con nome /cognome/_esercizio_js_79.js*/

class Automobile {
    constructor() {
        this.persone = 0;
        this.velocita = 0;
        this.marcia = 1;
        this.accesa = false;
    }
    stampaStato() {
        console.log("Persone:", this.persone,
            "| Velocità:", this.velocita,
            "| Marcia:", this.marcia,
            "| Accesa:", this.accesa);
        console.log("----------------------");
    }
    toggle() {
        this.accesa = !this.accesa;
    }
    setPersone(n) {
        if (this.velocita > 0) {
            console.log("ERRORE: non puoi cambiare persone in movimento");
            return;
        }
        if (n >= 0 && n <= 5) {
            this.persone = n;
        }
    }
    setVelocita(v) {
        if (!this.accesa) {
            console.log("ERRORE: auto spenta");
            return;
        }
        if (v >= 0 && v <= 180 && Math.abs(v - this.velocita) <= 30) {
            this.velocita = v;
        } else {
            console.log("ERRORE: variazione velocità non valida");
        }
    }
    aumentaMarcia() {
        if (!this.accesa) {
            console.log("ERRORE: auto spenta");
            return;
        }
        if (this.marcia < 6) {
            this.marcia++;
        }
    }
    diminuisciMarcia() {
        if (!this.accesa) {
            console.log("ERRORE: auto spenta");
            return;
        }
        if (this.marcia > 1) {
            this.marcia--;
        }
    }
}

let auto = new Automobile();
auto.stampaStato();
auto.toggle();
auto.stampaStato();
auto.setPersone(3);
auto.stampaStato();
auto.setVelocita(20);
auto.stampaStato();
auto.setPersone(5);
auto.stampaStato();
auto.aumentaMarcia();
auto.stampaStato();
auto.aumentaMarcia();
auto.stampaStato();
auto.setVelocita(100);
auto.stampaStato();
auto.diminuisciMarcia();
auto.stampaStato();
auto.setVelocita(0);
auto.stampaStato();
auto.setPersone(5);
auto.stampaStato();
auto.toggle();
auto.stampaStato();