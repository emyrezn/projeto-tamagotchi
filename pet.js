const gato = document.getElementById("sprite-gato");

const botaoDormir = document.getElementById("dormir");
const botaoComer = document.getElementById("comer");
const botaoBanho = document.getElementById("banho");

botaoDormir.addEventListener("click", () => {
    gato.src = "sprite-gato/sprite_4.png"; 
});

botaoComer.addEventListener("click", () => {
    gato.src = "sprite-gato/sprite_2.png"; 
});

botaoBanho.addEventListener("click", () => {
    gato.src = "sprite-gato/sprite_3.png"; 
});
