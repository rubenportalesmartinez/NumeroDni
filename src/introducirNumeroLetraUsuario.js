//Pido DNI completo al usuario
let DNICompleto = prompt("Introduce tu DNI Completo").toUpperCase();

// uso un Slice para abarcar de los caracteres 0 a 8 (números)
let DNINumber = Number(DNICompleto.slice(0, 8));
let DNILetter = DNICompleto[DNICompleto.length -1];

var letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];

if (isNaN(DNINumber) || DNINumber < 10000000 || DNINumber > 99999999){
    console.log("Error, introduce un número válido de 8 cifras");
} else {
        let resto = DNINumber % 23;
        let letraCorrecta = letras[resto];

        console.log(`El DNI es: ${DNINumber}`);
        console.log(`La letra calculada es ${DNILetter}`);
        console.log(`letra calculada: ${letraCorrecta}`);

// Yo iba a usar ==, pero tanto IA (sorry) como info consultada, aconseja ===

        if(DNILetter === letraCorrecta){
            console.log("El DNI es correcto");
        } else {
            console.log("La letra del DNI es incorrecta");
        }    
};
