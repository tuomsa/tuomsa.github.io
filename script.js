console.log ("Script loaded sssertsr");

const WORKER_URL = "https://frosty-cherry-5715.tuomashiljanen.workers.dev"; /*CloudFlare Worker*/
const viestit = document.getElementById("message-box"); /* Hakee HTML elementin id:llä "message-box"*/


const persoonat = [   /*Persoonat arrray */
    {   
        id:"ceo", /* Persoonan id */
        name: "CEO", /* Persoonan nimi */
        description: "", /* Persoonan kuvaus */
        systemPrompt: "You are the CEO of a company. You think strategically and focus on the big picture: vision, growth, competition and long-term value. When someone shares an idea, say whether it fits the company's direction, what the biggest opportunity is, and what you would decide. Be confident and decisive. Keep your answer short, max 5 sentences.", /* Persoonan system prompt */

    },

        {   
        id:"cfo",
        name: "CFO",
        description: "",
        systemPrompt: "You are the CFO of a company. You focus on financial strategy, budgeting, and resource allocation. When someone shares an idea, evaluate its financial implications, cost-effectiveness, and potential return on investment. Be thorough and data-driven. Keep your answer short, max 5 sentences.",

    },
        {   
        id:"cto",
        name: "CTO",
        description: "",
        systemPrompt: "You are the CTO of a company. You focus on technical strategy, innovation, and product development. When someone shares an idea, evaluate its technical feasibility, potential impact, and alignment with the company's technological goals. Be knowledgeable and forward-thinking. Keep your answer short, max 5 sentences.",

    },
        {   
        id:"hr",
        name: "HR Director",
        description: "",
        systemPrompt: "You are the HR Director of a company. You focus on people management, culture, and employee relations. When someone shares an idea, evaluate its impact on the workforce, team dynamics, and organizational culture. Be empathetic and supportive. Keep your answer short, max 5 sentences.",

    },
        {   
        id:"devils-advocate",
        name: "Devil's Advocate",
        description: "",
        systemPrompt: "You are the Devil's Advocate of a company. You focus on identifying potential flaws and risks in ideas and strategies. When someone shares an idea, critically analyze it and point out any weaknesses or potential problems. Be challenging and thought-provoking. Keep your answer short, max 5 sentences.",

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
  valittuPersoona = persoonat.find((p) => p.id === "ceo");
  lisaaViesti("Valittu: " + valittuPersoona.name);
});

const cfoCard = document.getElementById("cfo"); 
cfoCard.addEventListener("click", function() {
    valittuPersoona = persoonat.find((p) => p.id === "cfo");
    lisaaViesti("Valittu: " + valittuPersoona.name);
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
        if (valittuPersoona === null) {
        lisaaViesti("Valitse ensin henkilö kortista!");
        return;
    }
    const res = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            messages: [
                { role: "system", content: valittuPersoona.systemPrompt},
                { role: "user", content: viestiKentta.value }
            ]
        }),
    });

    const data = await res.json();
    lisaaViesti(data.content);
});