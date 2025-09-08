window.onload = () => {
    idle();
};

var idleImage = 0;
var idleWorker = 0;
function idle(){
    idleWorker = setInterval(
        ()=>{
            idleImage += 1;
            if(idleImage > 9) idleImage = 0;
            document.getElementById("character").src = "/assets/images/character movements/Idle__00"+idleImage+".png";
        },150
    ); 
    idleImage += 1;
    if(idleImage > 9) idleImage = 0;
    document.getElementById("character").src = "/assets/images/character movements/Idle__00"+idleImage+".png";   
}