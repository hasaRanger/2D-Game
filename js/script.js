window.onload = () => {
    idle();
};

//idle animation
var idleImage = 0;
var idleWorker = null;
function idle(){
    if (idleWorker) return; //prevents multiple intervals

    idleWorker = setInterval(() => {
        idleImage += 1;
        if (idleImage > 9) idleImage = 0;
        document.getElementById("character").src = "/assets/images/character movements/Idle__00" + idleImage + ".png";
    }, 150);

    idleImage += 1;
    if(idleImage > 9) idleImage = 0;
    document.getElementById("character").src = "/assets/images/character movements/Idle__00"+idleImage+".png";   
}

//run animation
var runImage = 0;
var runWorker = null;

function run(){
    if(runworker) return;

    runWorker = setInterval(() => {
        runImage += 1;
        if(runImage > 9) runImage = 0;
        document.getElementById("character").src = "/assets/images/character movements/Run__00"+runImage+".png";
    }, 100);

}

//jump animation
var jumpImage = 0;
var jumpWorker = null;

function jump(){
    if(jumpWorker) return;

    jumpWorker = setInterval(() => {
        jumpImage += 1;
        if(jumpImage > 9) jumpImage = 0;
        document.getElementById("character").src = "/assets/images/character movements/Jump__00"+jumpImage+".png";
    }, 100);
}

//slide animation
var slideImage = 0;
var slideWorker = null; 

function slide(){
    if(slideWorker) return;

    slideWorker = setInterval(() => {
        slideImage += 1;
        if(slideImage > 9) slideImage = 0;
        document.getElementById("character").src = "/assets/images/character movements/Slide__00"+slideImage+".png";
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
        document.getElementById("character").src = "/assets/images/character movements/Dead__00"+deadImage+".png";
    }, 100);
}