const targetWord = "ARABA";
let currentWord = "";

const letters = ["A","R","A","B","A"];

const wheel = document.getElementById("letter-wheel");
const grid = document.getElementById("grid");
const statusText = document.getElementById("status");

// GRID OLUŞTUR
for (let i=0; i<targetWord.length; i++) {
    const cell = document.createElement("div");
    cell.classList.add("grid-cell");
    cell.id = "cell_" + i;
    grid.appendChild(cell);
}

// HARFLERİ ÇEMBER OLARAK YERLEŞTİR
letters.forEach((ltr, i) => {
    const angle = (i / letters.length) * (Math.PI * 2);
    const x = 110 + Math.cos(angle) * 100;
    const y = 110 + Math.sin(angle) * 100;

    const div = document.createElement("div");
    div.classList.add("letter");
    div.style.left = x + "px";
    div.style.top = y + "px";
    div.dataset.letter = ltr;
    div.innerText = ltr;

    div.addEventListener("touchstart", startSelect);
    div.addEventListener("touchmove", selectMove);
    div.addEventListener("touchend", endSelect);

    wheel.appendChild(div);
});

function startSelect(e) {
    currentWord = "";
    statusText.innerText = "";
}

function selectMove(e) {
    const touch = e.touches[0];
    const elem = document.elementFromPoint(touch.clientX, touch.clientY);

    if (elem && elem.classList.contains("letter")) {
        const l = elem.dataset.letter;
        if (!currentWord.includes(elem.id + "-picked")) {
            currentWord += l;
            elem.style.opacity = "0.5";
            elem.id += "-picked";
        }
    }
}

function endSelect() {
    checkWord();
    resetLetters();
}

function resetLetters() {
    Array.from(document.getElementsByClassName("letter")).forEach(el => {
        el.style.opacity = "1";
        el.id = el.id.replace("-picked", "");
    });
}

function checkWord() {
    if (currentWord === targetWord) {
        statusText.innerText = "Doğru!";
        fillGrid();
    } else {
        statusText.innerText = "Olmadı, tekrar dene.";
    }
}

function fillGrid() {
    for (let i=0; i<targetWord.length; i++) {
        document.getElementById("cell_" + i).innerText = targetWord[i];
    }
}