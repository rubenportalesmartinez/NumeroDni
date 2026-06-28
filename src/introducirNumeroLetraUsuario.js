/* Pido Número y letra, como siempre es mayúscula usu un UpperCase
let numDNI = Number(prompt("Introduce el número de tu DNI o te sacrifico a los dioses: "));

 Yo pondría un bucle while para que pusiese los datos correctos...
while (numDNI < 10000000 || numDNI > 99999999){
    numDNI = Number(prompt("Pon 8 cifras o te caneo"));
}

let letraDNI = prompt("Siento ser pesado, pero necesito la letra").toUpperCase();
*/

// pero vamos a usar la opción if, que es la que pide el ejercicio
let numDNI = Number(prompt("Introduce el número de DNI"));
let letraDNI = prompt("Introduce la letra de tu DNI").toUpperCase();

var letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];

if (isNaN(numDNI) || numDNI < 10000000 || numDNI > 99999999){
    console.log("Error, introduce un número válido de 8 cifras");
} else {
        let resto = numDNI % 23;
        let letraCorrecta = letras[resto];

        console.log(`El DNI es: ${numDNI}`);
        console.log(`La letra calculada es ${letraDNI}`);
        console.log(`letra calculada: ${letraCorrecta}`);

        if(letraDNI === letraCorrecta){
            console.log("El DNI es correcto");
        } else {
            console.log("La letra del DNI es incorrecta");
        }    
};
