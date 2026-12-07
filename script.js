console.log ("Script loaded sssertsr");

const persoonat = [
    {   
        id:"ceo",
        name: "CEO",
        description: "",
        systemPrompt: "This CEO is very strategic.",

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

const ceoCard = document.getElementById("ceo");
ceoCard.addEventListener("click", function() {
    console.log("CEO card clicked!");
});

const cfoCard = document.getElementById("cfo");
cfoCard.addEventListener("click", function() {
    console.log("CFO card clicked!");
});

const ctoCard = document.getElementById("cto");
ctoCard.addEventListener("click", function() {
    console.log("CTO card clicked!");
});

const hrCard = document.getElementById("hr");
hrCard.addEventListener("click", function() {
    console.log("HR card clicked!");
});

const devilsAdvocateCard = document.getElementById("devils-advocate");
devilsAdvocateCard.addEventListener("click", function() {
    console.log("Devil's Advocate card clicked!");
});
