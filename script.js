let tamanhoQuadrado = 20;
let velocidade = 100;

const canvas = document.getElementById("snakeGame");
const ctx = canvas.getContext("2d");

const menu = document.getElementById("menu");
const btnFullscreen = document.getElementById("fullscreenBtn");

let jogoIniciado = false;
let pausado = false;

// 🔥 TELA CHEIA DINÂMICA
function ajustarTela() {
    canvas.width = Math.floor(window.innerWidth / tamanhoQuadrado) * tamanhoQuadrado;
    canvas.height = Math.floor(window.innerHeight / tamanhoQuadrado) * tamanhoQuadrado;
}
ajustarTela();
window.addEventListener("resize", ajustarTela);

// Cobra
let cobra = [{ x: 200, y: 200 }];
let direcao = { x: tamanhoQuadrado, y: 0 };

let comida = {};
let pontos = 0;

function criarComida() {
    const colunas = canvas.width / tamanhoQuadrado;
    const linhas = canvas.height / tamanhoQuadrado;

    comida = {
        x: Math.floor(Math.random() * colunas) * tamanhoQuadrado,
        y: Math.floor(Math.random() * linhas) * tamanhoQuadrado
    };
}
criarComida();

// LOOP
function main() {

    if (!jogoIniciado) {
        requestAnimationFrame(main);
        return;
    }

    if (pausado) {
        desenharPause();
        requestAnimationFrame(main);
        return;
    }

    setTimeout(() => {

        if (verificarGameOver()) {
            alert("Game Over! Pontos: " + pontos);
            location.reload();
            return;
        }

        limparTela();
        desenharComida();
        moverCobra();
        desenharCobra();
        desenharHUD();

        main();

    }, velocidade);
}

// FUNÇÕES
function limparTela() {
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function desenharHUD() {
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Pontos: " + pontos, 20, 30);
}

function desenharPause() {
    ctx.fillStyle = "white";
    ctx.font = "40px Arial";
    ctx.fillText("PAUSADO", canvas.width / 2 - 100, canvas.height / 2);
}

function moverCobra() {
    const novaCabeca = {
        x: cobra[0].x + direcao.x,
        y: cobra[0].y + direcao.y
    };

    cobra.unshift(novaCabeca);

    if (novaCabeca.x === comida.x && novaCabeca.y === comida.y) {
        pontos++;
        criarComida();
    } else {
        cobra.pop();
    }
}

function desenharCobra() {
    ctx.fillStyle = "#2ecc71";
    cobra.forEach(p => {
        ctx.fillRect(p.x, p.y, tamanhoQuadrado - 1, tamanhoQuadrado - 1);
    });
}

function desenharComida() {
    ctx.fillStyle = "#e74c3c";
    ctx.fillRect(comida.x, comida.y, tamanhoQuadrado, tamanhoQuadrado);
}

function verificarGameOver() {
    const c = cobra[0];

    return (
        c.x < 0 ||
        c.x >= canvas.width ||
        c.y < 0 ||
        c.y >= canvas.height ||
        cobra.slice(1).some(p => p.x === c.x && p.y === c.y)
    );
}

// CONTROLES
document.addEventListener("keydown", (e) => {

    jogoIniciado = true;
    menu.style.display = "none";

    if (e.key === "p") pausado = !pausado;

    if (e.key === "ArrowUp" && direcao.y === 0) {
        direcao = { x: 0, y: -tamanhoQuadrado };
    }
    if (e.key === "ArrowDown" && direcao.y === 0) {
        direcao = { x: 0, y: tamanhoQuadrado };
    }
    if (e.key === "ArrowLeft" && direcao.x === 0) {
        direcao = { x: -tamanhoQuadrado, y: 0 };
    }
    if (e.key === "ArrowRight" && direcao.x === 0) {
        direcao = { x: tamanhoQuadrado, y: 0 };
    }
});

// BOTÃO FULLSCREEN
btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    }
});

main();