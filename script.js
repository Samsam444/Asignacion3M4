const lienzo = document.getElementById("lienzo");
const lapizContexto = lienzo.getContext("2d");

let presionandoMouse = false;
let mouseDibujar = false;
let Borrador = false;
const seleccionColor = document.getElementById("color");
const seleccionGrosor = document.getElementById("grosor");
const seleccionBorrar = document.getElementById("borrar");

lienzo.addEventListener("pointerdown", () => {
    presionandoMouse = true;
    mouseDibujar = true;
    lapizContexto.beginPath();
    lapizContexto.moveTo(evento.offsetX, evento.offsetY);
});
lienzo.addEventListener("pointerup", () => {
    presionandoMouse = false;
    mouseDibujar = false;
    lapizContexto.beginPath();
});
lienzo.addEventListener("mouseenter", () => {
    if(presionandoMouse){
        mouseDibujar = true;
        lapizContexto.beginPath();
        lapizContexto.moveTo(evento.offsetX, evento.offsetY);
    }
})
lienzo.addEventListener("pointerout", () => {
    mouseDibujar = false;
    lapizContexto.beginPath();
});
lienzo.addEventListener("pointermove", dibujar);
lienzo.style.touchAction = "none";
document.getElementById("color").onclick = () =>{Borrador = false;};
document.getElementById("borrar").onclick = () =>{Borrador = true;};

function dibujar(evento){
    if(!mouseDibujar) return;
    if(Borrador){
        lapizContexto.globalCompositeOperation = "destination-out";
    }else{
        lapizContexto.globalCompositeOperation = "source-over";
        lapizContexto.strokeStyle = seleccionColor.value;
    }

    lapizContexto.lineWidth = seleccionGrosor.value;
    lapizContexto.lineCap = "round";
    lapizContexto.strokeStyle = seleccionColor.value;

    lapizContexto.lineTo(evento.offsetX, evento.offsetY);
    lapizContexto.stroke();
    lapizContexto.beginPath();
    lapizContexto.moveTo(evento.offsetX, evento.offsetY);

}
