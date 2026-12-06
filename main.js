const readlineSync = require('readline-sync');
let nombre = readlineSync.question("Como te llamas? ");

function Saludar(nombre){
   return  "Hola " + nombre + ", bienvenido a SanitApp"
}
const mensaje = Saludar(nombre);
console.log(mensaje)
console.log("la idea de este proyecto para el curso es hacer una app de portal de salud personal totalmente funcional")