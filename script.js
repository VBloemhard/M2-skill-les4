const hallo = document.getElementById("hallo");

hallo.style.backgroundColor = "black";
hallo.style.color = "white";

const button = document.getElementById("button");

button.addEventListener("click", function(){
    alert("Je hebt op me geklickt. (button door Vincent)")
});






const nikita = document.getElementById("nikita");

nikita.addEventListener("click", function(){
    hallo.style.backgroundColor = "lightblue";
    alert("Je hebt de kleur veranderd.")
});