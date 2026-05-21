/* Esercizio js_73
JS Objects
Per svolgere l'esercizio è necessario utilizzare un form
Vediamo qui il classico modo di processare il form client-side e non server-side
<form id="<id form>">
<input type="submit" value="Submit" onclick="process_form()" />
</form>
collego un event handler chiamato process_form all'evento click sul pulsante submit del form Ora inibisco il normale funzionamento del form per gestirlo client-side e non server-side
Aggiungo un event handler all'inizio del file .js
// aggiunge un handler all'evento DOMContentLoaded
// che viene generato quando la pagina HTML ha terminato il suo caricamento
document.addEventListener("DOMContentLoaded", function() {
// ricata l'oggetto DOM del form
let form_utente = document.getElementById(<id form>);
//aggiunge un handler all'evento submit del form
//in modo da inibire il normale funzionamento (invio del form verso il server)
form_utente.addEventListener("submit", function (event) {
event.preventDefault();
});
});
Infine definisco l'event_handler per il processamento del form
//processa il form quando l'utente preme submit
function process_form() {
}
console.log("process form");
form = document.forms[< form><];
console.log(form.elements[<id elemento form>].value);
In questo modo quando l'utente preme il pulsante submit del form, il form stesso non sarà inviato al server event.preventDefault()
Nell'handler di processamento del form posso accedere ai vari campi del form
form.elements[<id elemento form>].value
Questo è il classico modo di processare un form lato client-side grazie a JS
1. Creare una pagina HTML e JS contenente un form di registrazione utente
2. Il form deve contenere i seguenti campi
1. nome
2. cognome
3. età
4. colore dei capelli
3. Alla pressione del pulsante submit, il codice deve:
Creare un oggetto vuoto di nome User con i relativi attributi valorizzati con i valori inseriti nel form
Definire un metodo dell'oggetto chiamato descrivi
Scandire dinamicamente tutte le proprietà dell'oggetto ed aggiungere dinamicamente alla pagina HTML
un tag p con il valore della proprietà letta
Invocare il metodo descrivi che deve stampare su console il segunete messaggio: "ciao io sono l'utente <nome> <cognome> di anni <età> e con i capelli color <colore dei capelli>", dove i valori tra <> sono sostituiti con le proprietà dell'oggetto
Rimuovere le proprietà età e colore dei capelli dall'oggetto e con un ciclo aggiungere dinamicamente alla pagina HTML un tag p con il valore della proprietà rimanenti
4. Consegnare su github il file con nome /cognome/_esercizio_js_73.html e /cognome/_esercizio_js_73.js */


document.addEventListener("DOMContentLoaded", function () {
    let form = document.getElementById("formUtente");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
    });
});


function process_form() {
    let form = document.forms["formUtente"];
    let nome = form.elements["nome"].value;
    let cognome = form.elements["cognome"].value;
    let eta = form.elements["eta"].value;
    let capelli = form.elements["capelli"].value;
    let User = {
        nome: nome,
        cognome: cognome,
        eta: eta,
        capelli: capelli,
        descrivi: function () {
            console.log("ciao io sono l'utente " + this.nome + " " + this.cognome +
                " di anni " + this.eta + " e con i capelli color " + this.capelli);
        }
    };
    let output = document.getElementById("output");
    output.innerHTML = "";
    for (let key in User) {
        if (typeof User[key] !== "function") {
            let p = document.createElement("p");
            p.textContent = key + ": " + User[key];
            output.appendChild(p);
        }
    }
    User.descrivi();
    delete User.eta;
    delete User.capelli;
    let hr = document.createElement("hr");
    output.appendChild(hr);
    for (let key in User) {
        if (typeof User[key] !== "function") {
            let p = document.createElement("p");
            p.textContent = key + ": " + User[key];
            output.appendChild(p);
        }
    }
}