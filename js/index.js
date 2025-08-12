let botonIniciarSesion = document.querySelector("#ini_ses");

botonIniciarSesion.addEventListener("click", function(){
    botonIniciarSesion.textContent = "Cerrar Sesion"
});

let botonAgregarArticulo = document.querySelector("#edit");

botonAgregarArticulo.addEventListener("click", function(event){
    this.closest("#edit").remove()
});

let botonLike1 = document.querySelector(".like1");
let Titulo1 = document.querySelector("#title1");
let Likes1 = document.querySelector("#likes1");
var Likes11 = 0
var text1 = Titulo1.textContent;
var text11 = "Le has dado Me Gusta a: " + text1;
botonLike1.addEventListener("click",function(){
    alert(text11);
    Likes11++
    Likes1.textContent = Likes11;
});

let botonLike2 = document.querySelector(".like2");
let Titulo2 = document.querySelector("#title2");
let Likes2 = document.querySelector("#likes2");
let Likes21 = 0
var text2 = Titulo2.textContent;
var text21 = "Le has dado Me Gusta a: " + text2;
botonLike2.addEventListener("click",function(){
    alert(text21);
    Likes21++
    Likes2.textContent = Likes21
});