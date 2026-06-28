// Pido Número y letra, como siempre es mayúscula usu un UpperCase
const numDNI = Number(prompt("Introduce el número de tu DNI o te sacrifico a los dioses: "));
const letraDNI = prompt("Siento ser pesado, pero necesito la letra").toUpperCase();

// Comprobamos si es menor que 0 o mayor que 999999
/*if (numDNI < 0 || numDNI > 999999) {
    console.log("Me has mentido, bergante, el número del DNI no es válido.");
} else {
    console.log("Número válido.");
}*/

// No obstante, tiene que tener 8 cifras para ser un DNI
if (numDNI < 10000000 || numDNI > 99999999){
    console.log("No me engañes, que me encabrono");
} else {
    console.log("Ahora sí");
}