console.log("javascriptit geladen");

const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")
let x = 0;
let y = 0;

const vijanden = [];
let spawnTeller = 0;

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
    ctx.fillRect(x, y, 50, 50)
    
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
        const dx = (x + 25) - (vijand.x + vijand.grootte / 2);
        const dy = (y + 25) - (vijand.y + vijand.grootte / 2);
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
if (spawnTeller >= 60) {
        spawnVijand();
    spawnTeller = 0;
}
beweegVijanden();
drawachtergrond();
    drawachtergrond();
    drawVijanden();
    drawspeler()
    requestAnimationFrame(beweeg)
}



addEventListener("keydown",
    function druk(e) {
        console.log(e.key)
        if (e.key == "d" || e.key == "ArrowRight") x += 25;
        if (e.key == "a" || e.key == "ArrowLeft") x -= 25;
        if (e.key == "w" || e.key == "ArrowUp") y -= 25;
        if (e.key == "s" || e.key == "ArrowDown") y += 25;
        if (x < 0) x = 0;
        if (x > canvas.width - 50) x = canvas.width - 50;
        if (y < 0) y = 0;
        if (y > canvas.height - 50) y = canvas.height - 50;
    }

)
beweeg()