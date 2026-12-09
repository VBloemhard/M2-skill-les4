const hallo = document.getElementById("hallo");

hallo.style.backgroundColor = "black";
hallo.style.color = "white";

const button = document.getElementById("button");
const nikita = document.getElementById("nikita");

button.addEventListener("click", function(){
    alert("Je hebt op me geklickt.")
});

nikita.addEventListener("click", function(){
    hallo.style.backgroundColor = "lightblue";
    alert("Je hebt de kleur veranderd.")
});