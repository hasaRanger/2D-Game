window.onload = () => {
    idle(); // Start idle animation as soon as the window loads
    // Score board is hidden in the title screen
    document.getElementById("score").classList.add("hidden");
    document.getElementById("highest-score").classList.add("hidden");
    document.getElementById("play").onclick = () => {
        stopIdle(); // Stop idle animation when play is pressed
        run();
        // Show score and highest score when play is pressed
        document.getElementById("score").classList.remove("hidden");
        document.getElementById("highest-score").classList.remove("hidden");
        document.getElementById("title").classList.add("hidden");
        moveBackground();
        updateScore();
    }
};

//idle animation
var idleImage = 0;
var idleWorker = null;

function idle(){
    if (idleWorker) return; //prevents multiple intervals

    idleWorker = setInterval(() => {
        idleImage += 1;
        if (idleImage > 9) idleImage = 0;
        document.getElementById("character").src = "assets/images/character movements/Idle/Idle__00" + idleImage + ".png";
    }, 180);
}
function stopIdle(){
    clearInterval(idleWorker);
    idleWorker = null;
}

//run animation
var runImage = 0;
var runWorker = null;

function run(){
    if(runWorker) return;

    runWorker = setInterval(() => {
        runImage += 1;
        if(runImage > 9) runImage = 0;
        document.getElementById("character").src = "assets/images/character movements/Run/Run__00"+ runImage + ".png";
    }, 200);

}
function stopRun(){
    clearInterval(runWorker);
    runWorker = null;
}

//jump animation
var jumpImage = 0;
var jumpWorker = null;

function jump(){
    if(jumpWorker) return;

    jumpWorker = setInterval(() => {
        jumpImage += 1;
        if(jumpImage > 9) jumpImage = 0;
        document.getElementById("character").src = "assets/images/character movements/Jump/Jump__00"+ jumpImage +".png";
    }, 200);
}

//slide animation
var slideImage = 0;
var slideWorker = null; 

function slide(){
    if(slideWorker) return;

    slideWorker = setInterval(() => {
        slideImage += 1;
        if(slideImage > 9) slideImage = 0;
        document.getElementById("character").src = "assets/images/character movements/Slide/Slide__00"+slideImage+".png";
    }, 100);
}

//dead animation
var deadImage = 0;
var deadWorker = null;

function dead(){
    if(deadWorker) return;

    deadWorker = setInterval(() => {
        deadImage += 1;
        if(deadImage > 9) deadImage = 0;
        document.getElementById("character").src = "assets/images/character movements/Dead/Dead__00"+deadImage+".png";
    }, 100);
}

//update score every second
var score = 0;
var scoreWorker = null;

function updateScore(){
    if(scoreWorker) return;

    scoreWorker = setInterval(() => {
        score += 1;
        document.getElementById("score").innerText = "Score: " + score;
    }, 100);
}

//move background to the left
let groundX = 0;
let forestX = 0;
let mountainsX = 0;
let cloudsX = 0;
let skyX = 0;
var backgroundWorker = null;

function moveBackground(){
    if(backgroundWorker) return;
    
    backgroundWorker = setInterval(
        () => {
            groundX -= 10;
            forestX -= 5;
            mountainsX -= 2;
            cloudsX -= 1;
            skyX -= 0.5;
            document.getElementById("background").style.backgroundPosition = `${groundX}px center, ${forestX}px center, ${mountainsX}px center, ${cloudsX}px center, ${skyX}px center`;
        },50
    );
}

let obstacles = ["flame.gif", "dragon.jpg", "poison_ivy.gif", "mosquito.gif"];
let obstacleSpace = 800; //minimum distance between obstacles
let spawnTimer = 0;
let obstacleWorker = null;

function spawnObstacles(){
    let size = Math.random() * (70 - 30) + 30;
}