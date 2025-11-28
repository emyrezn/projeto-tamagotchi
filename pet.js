const gato = document.getElementById("sprite-gato");
const botaoDormir = document.getElementById("dormir");
const botaoComer = document.getElementById("comer");
const botaoBanho = document.getElementById("banho");
const fomebar = document.getElementById("fome");
const higienebar = document.getElementById("higiene");
const sonobar = document.getElementById("sono");
const nomePetInput = document.getElementById("nomePetInput");
const salvarNome = document.getElementById("salvarNome");
const nomePetExibido = document.getElementById("nomePetExibido");

let nomePet = "Gatinho";

salvarNome.addEventListener("click", () => {
    const nome = nomePetInput.value.trim();

    if (nome !== "") {
        nomePet = nome;
        nomePetExibido.textContent = `Nome: ${nomePet}`;
        registrarAcao(`Você nomeou seu pet como ${nomePet}`);
    }
});

let fome = 5;
let higiene = 5;
let sono = 5;
let spriteTemporario = false;

const gatoEstado = {
    fome: () => fome,
    higiene: () => higiene,
    sono: () => sono,
    status: function() {
        return `Fome: ${this.fome()}, Higiene: ${this.higiene()}, Sono: ${this.sono()}`;
    }
};
function adicionarItemHistorico(texto) {
    const ul = document.getElementById("lista-historico");

    const li = document.createElement("li");
    li.textContent = texto;

    ul.appendChild(li);

    setTimeout(() => {
        li.remove();
    }, 10000);
}
let historico = [];

function registrarAcao(acao) {
    historico.push({
        acao: acao,
        hora: new Date().toLocaleTimeString()
    });

    adicionarItemHistorico(`${acao} — ${historico[historico.length - 1].hora}`);
}

 document.addEventListener("keydown", (event) => {
    if (event.key === "c") document.getElementById("comer").click();
    if (event.key === "d") document.getElementById("dormir").click();
    if (event.key === "b") document.getElementById("banho").click();
});

function retornarSpriteInicial(sprite, tempo = 4000) {
    spriteTemporario = true;
    gato.src = sprite;

    setTimeout(() => {
        spriteTemporario = false;
        if (!gato.src.includes("sprite_1.png")) {
            gato.src = "sprite-gato/sprite_1.png"; // volta ao normal
        }
    }, tempo);
}

document.getElementById("comer").addEventListener("click", () => {
    if (fome < 5) fome++;
    registrarAcao(`${nomePet} comeu`);
    retornarSpriteInicial("sprite-gato/sprite_2.png");
    atualizarBolinha();
});
document.getElementById("dormir").addEventListener("click", () => {
    if (sono < 5) sono++;
    registrarAcao(`${nomePet} dormiu`);
    retornarSpriteInicial("sprite-gato/sprite_4.png");
    atualizarBolinha();
});
document.getElementById("banho").addEventListener("click", () => {
    if (higiene < 5) higiene++;
    registrarAcao(`${nomePet} tomou banho`);
    retornarSpriteInicial("sprite-gato/sprite_1.png");
    atualizarBolinha();
});

function atualizarBolinha() {
    fomebar.textContent = "●".repeat(fome) + "○".repeat(5 - fome);
    higienebar.textContent = "●".repeat(higiene) + "○".repeat(5 - higiene);
    sonobar.textContent = "●".repeat(sono) + "○".repeat(5 - sono);

    if (!spriteTemporario && higiene <= 1) {
        gato.src = "sprite-gato/sprite_3.png"; // sujo
    }
    const statusDiv = document.getElementById("statusPet");
    statusDiv.textContent = gatoEstado.status();}

setInterval(() => {
    fome = Math.max(0, fome - 1);
    higiene = Math.max(0, higiene - 1);
    sono = Math.max(0, sono - 1);

    atualizarBolinha();
}, 13000);
