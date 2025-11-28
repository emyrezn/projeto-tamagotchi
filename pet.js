const gato = document.getElementById("sprite-gato");

const botaoDormir = document.getElementById("dormir");
const botaoComer = document.getElementById("comer");
const botaoBanho = document.getElementById("banho");
const fomebar = document.getElementById("fome");
const higienebar = document.getElementById("higiene");
const sonobar = document.getElementById("sono");

let fome = 5;
let higiene = 5;
let sono = 5;

document.getElementById("comer").addEventListener("click", () => {
    if (fome < 5) fome++;
    gato.src = "sprite-gato/sprite_2.png";
    atualizarBolinha();
});
document.getElementById("dormir").addEventListener("click", () => {
    if (sono < 5) sono++;
    gato.src = "sprite-gato/sprite_4.png";
    atualizarBolinha();
});
document.getElementById("banho").addEventListener("click", () => {
    if (higiene < 5) higiene++;
    gato.src = "sprite-gato/sprite_1.png";
    atualizarBolinha();
});



function atualizarBolinha() {
    fomebar.textContent = "●".repeat(fome) + "○".repeat(5 - fome);
    higienebar.textContent = "●".repeat(higiene) + "○".repeat(5 - higiene);
    sonobar.textContent = "●".repeat(sono) + "○".repeat(5 - sono);

    if (higiene <= 1) {
        gato.src = "sprite-gato/sprite_3.png"; // sujo
    } else 
        if (gato.src.includes("sprite_3.png")) {
        gato.src = "sprite-gato/sprite_1.png";
    }
}

setInterval(() => {
    fome = Math.max(0, fome - 1);
    higiene = Math.max(0, higiene - 1);
    sono = Math.max(0, sono - 1);

    atualizarBolinha();
}, 13000);
