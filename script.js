//1. Variables independientes para seguimiento//
let likesLinn = 0;
let likesLina =0;
let likesMateo = 0;

//2. Funcion para la publicacion de Linn O.//

function aumentarLike1(){
    likesLinn++; // Aumenta la variable de Linn
    document.querySelector('.count-1').innerText = likesLinn +" like(s)";
}

//3.Funcion para la publicacion de Lina K.//
function aumentarLike2(){
    likesLina++;
    document.querySelector('.count-2').innerText = likesLina +" like(s)";
}

//4.Funcion para la publicacion de Mateo H.//
function aumentarLike3(){
    likesMateo++; //Aumenta la variable de Mateo
    document.querySelector('.count-3').innerText = likesMateo +" like(s)";
}

