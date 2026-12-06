const readlineSync = require('readline-sync');
let nombre = readlineSync.question("Como te llamas? ");

function Saludar(nombre){
   return  "Hola " + nombre + ", bienvenido a SanitApp"
}

const mensaje = Saludar(nombre);
console.log(mensaje)

