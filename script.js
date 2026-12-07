console.log ("Script loaded successfully!");
const persoonat = [
    {   
        id:"ceo",
        name: "CEO",
        description: "",
        systemPrompt: "This CEO is very interested in the latest trends in technology and business. They are always looking for innovative solutions to improve the company's performance and stay ahead of the competition. The CEO is a strategic thinker who values data-driven decision-making and is open to new ideas and perspectives.",

    }
];

console.log (persoonat);
console.log (persoonat[0].name);
const ceoCard = document.getElementById("ceo");
ceoCard.addEventListener("click", function() {
    console.log("CEO card clicked!");
    // Here you can add code to open a chat window or perform any other action when the CEO card is clicked.
});