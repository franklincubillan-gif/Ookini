function calcularPrecio(precioUnitario,cantidad){
    const total= precioUnitario*cantidad;
    return total; 
}

//una funcion que decide 

function puedeReservar(cantidad){
    // return cantidad <= 2;
    //)
    function puedeReservar(tazasDiponibles){
    return tazasDiponibles > 0; 
    }
}
//const botonReservar= document.querySelector("#boton-reservar");

// botonReservar.addEventListener("click", function() {
   // console.log("El usuario hizo clic");
//});

const botonReserva= document.querySelector("#boton-reservar");
const contadorTazas= document.querySelector("#contador-tazas");

botonReservar.addEventListener("click", function()) {
    const tazasActuale= Number(contadorTazas.textContent);

    if(puedeReservar(tazasActuales)) {
        contadorTazas.texContent= tazasActuales -1;
     
    }else {
        botonReservar.textContent="Sin cupos";
        botonReservar.disabled= true;
     }
    };