console.log ("Script loaded sssertsr");

const WORKER_URL = "https://frosty-cherry-5715.tuomashiljanen.workers.dev"; /*CloudFlare Worker*/
const viestit = document.getElementById("message-box"); /* Hakee HTML elementin id:llä "message-box"*/


const persoonat = [   /*Persoonat arrray */
    {   
        id:"ceo", /* Persoonan id */
        name: "CEO", /* Persoonan nimi */
        description: "", /* Persoonan kuvaus */
        systemPrompt: "This CEO is very strategic.", /* Persoonan system prompt */

    },

        {   
        id:"cfo",
        name: "CFO",
        description: "",
        systemPrompt: "This CFO is very detail-oriented.",

    },
        {   
        id:"cto",
        name: "CTO",
        description: "",
        systemPrompt: "This CTO is very technical.",

    },
        {   
        id:"hr",
        name: "HR Director",
        description: "",
        systemPrompt: "This HR Director is very people-oriented.",

    },
        {   
        id:"devils-advocate",
        name: "Devil's Advocate",
        description: "",
        systemPrompt: "This Devil's Advocate is very critical.",

    }
];


let valittuPersoona = null; /* Pitää kirjaa mikä persoona on valittu */
const viestiKentta = document.getElementById("idea-input"); /* Hakee HTML elementin id:llä "idea-input" */
const lahetaNappi = document.getElementById("send-btn"); /* Hakee HTML elementin id:llä "send-btn" */
function lisaaViesti(teksti) {
    const p = document.createElement("p"); /* Luo uuden p elementin */
    p.textContent = teksti; /* Asettaa p elementin tekstin */
    viestit.append(p); /* Lisää p elementin viestit elementtiin */
}


const ceoCard = document.getElementById("ceo"); /* CEO toiminnallisuuss */ 
ceoCard.addEventListener("click", function() {
  valittu = persoonat.find((p) => p.id === "ceo");
  lisaaViesti("Valittu: " + valittu.name);
});

const cfoCard = document.getElementById("cfo"); 
cfoCard.addEventListener("click", function() {
    valittu = persoonat.find((p) => p.id === "cfo");
    lisaaViesti("Valittu: " + valittu.name);
});

const ctoCard = document.getElementById("cto");       
ctoCard.addEventListener("click", function() {
    console.log("CTO card clicked!");
});

const hrCard = document.getElementById("hr");   
hrCard.addEventListener("click", function() {
    console.log("HR card clicked!");
});

const devilsAdvocateCard = document.getElementById("devils-advocate"); /* Hakee HTML elementin id:llä "devils-advocate" */
devilsAdvocateCard.addEventListener("click", function() {
    console.log("Devil's Advocate card clicked!");
});


lahetaNappi.addEventListener("click", async function() {
    const res = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            messages: [
                { role: "user", content: viestiKentta.value },
                { role: "system", content: valittuPersoona.systemPrompt}
            ]
        }),
    });

    const data = await res.json();
    lisaaViesti(data.content);
});