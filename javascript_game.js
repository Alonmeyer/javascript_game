console.log("javascriptit geladen");

const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")

let x = 0;
let y = 0;

function canvasgrote(){
     canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', canvasgrote);
canvasgrote();

function drawachtergrond() {
    ctx.clearRect(0, 0, canvas.width, canvas.height) 
}

function drawspeler() {
    ctx.fillRect(x, y, 50, 50)
}

function beweeg() {
    drawachtergrond();
    drawspeler()
    requestAnimationFrame(beweeg)
}

addEventListener("keydown",
    function druk(e) {
        console.log(e.key)
        if (e.key == "d") x += 25; {}
        if (e.key == "a") x += -25; {}
        if (e.key == "w") y += -25; {}
        if (e.key == "s") y +=  25; {}
        if (x < 0) x = 0;
        if (x > canvas.width -50) x = canvas.width - 50;
          if (y < 0) y= 0;
        if (y > canvas.height -50) y = canvas.height - 50;
    }

)
beweeg()