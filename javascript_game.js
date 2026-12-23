console.log("javascriptit geladen");

const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")
const vijanden = [];
let spawnTeller = 0;
const keys = {};
const speler = { x: 0, y: 0, grootte: 50, snelheid: 5 };

function canvasgrote() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', canvasgrote);
canvasgrote();

function drawachtergrond() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
}

function drawspeler() {
    ctx.fillStyle = "black";
    ctx.fillRect(speler.x, speler.y, speler.grootte, speler.grootte);

}
function spawnVijand() {
    console.log("spawnvijand")
    const vijand = { x: 0, y: 0, grootte: 40, snelheid: 1.5 };
    const kant = Math.floor(Math.random() * 4);

    if (kant === 0) {
        vijand.x = Math.random() * canvas.width;
        vijand.y = -vijand.grootte;
    } else if (kant === 1) {
        vijand.x = Math.random() * canvas.width;
        vijand.y = canvas.height;
    } else if (kant === 2) {
        vijand.x = -vijand.grootte;
        vijand.y = Math.random() * canvas.height;
    } else {
        vijand.x = canvas.width;
        vijand.y = Math.random() * canvas.height;
    }

    vijanden.push(vijand);
}

function beweegVijanden() {
    for (const vijand of vijanden) {
        // verschil tussen het midden van de speler en het midden van de vijand
        const dx = (speler.x + speler.grootte / 2) - (vijand.x + vijand.grootte / 2);
        const dy = (speler.y + speler.grootte / 2) - (vijand.y + vijand.grootte / 2);
        const afstand = Math.hypot(dx, dy);

        if (afstand > vijand.snelheid) {
            vijand.x += (dx / afstand) * vijand.snelheid;
            vijand.y += (dy / afstand) * vijand.snelheid;
        }
    }
}

function drawVijanden() {
    ctx.fillStyle = "green";
    for (const vijand of vijanden) {
        ctx.fillRect(vijand.x, vijand.y, vijand.grootte, vijand.grootte);
    }
}

function beweeg() {
    spawnTeller++;
    if (spawnTeller >= 100) {
        spawnVijand();
        spawnTeller = 0;
    }
    beweegspeler();
    beweegVijanden();
    colisions();
    drawachtergrond();
    drawVijanden();
    drawspeler()
    requestAnimationFrame(beweeg)
}

function beweegspeler() {
    if (keys["d"] == true || keys["D"] == true || keys["ArrowRight"] == true) speler.x += speler.snelheid;
    if (keys["a"] == true || keys["A"] == true || keys["ArrowLeft"] == true) speler.x -= speler.snelheid;
    if (keys["w"] == true || keys["W"] == true || keys["ArrowUp"] == true) speler.y -= speler.snelheid;
    if (keys["s"] == true || keys["S"] == true || keys["ArrowDown"] == true) speler.y += speler.snelheid;
    if (speler.x < 0) speler.x = 0;
    if (speler.x > canvas.width - speler.grootte) speler.x = canvas.width - speler.grootte;
    if (speler.y < 0) speler.y = 0;
    if (speler.y > canvas.height - speler.grootte) speler.y = canvas.height - speler.grootte;
}

function colisions() {
    for (const vijand of vijanden)
    if (isCollision(speler, vijand)){
        console.log("botsing");}
}

function isCollision(a, b) {
    let groot = b;
    let klein = a;
    if (a.grootte > b.grootte) {
        groot = a;
        klein = b;
    }
    if (klein.x + klein.grootte < groot.x) return false;
    if (klein.x > groot.x + groot.grootte) return false;

    if (klein.y + klein.grootte < groot.y) return false;
    if (klein.y > groot.y + groot.grootte) return false;

    return true;
}

addEventListener("keydown",
    function druk(e) {
        keys[e.key] = true;
    }

)
addEventListener("keyup",
    function druk(e) {
        keys[e.key] = false;
    }

)
beweeg()