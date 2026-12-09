const hallo = document.getElementById("hallo");

hallo.style.backgroundColor = "black";
hallo.style.color = "white";

const button = document.getElementById("buttonVincent");
const buttonA = document.getElementById("ButtonAljune");
button.addEventListener("click", function(){
    alert("Je hebt op me geklickt. (button door Vincent)")
});
buttonA.addEventListener("click", function(changeColor)
{
const randomColor = "#" + Math.floor(Math.random() * 16777215). toString(16);
document.body.style.backgroundColor = randomColor;
})