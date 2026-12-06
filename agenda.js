const readlineSync = require('readline-sync');

let agenda = []; 
let opcion = "";

do {
    console.log("----------------")
    console.log("MENÚ AGENDA");
    console.log("1. Añadir");
    console.log("2. Listar");
    console.log("3. Eliminar");
    console.log("4. Salir");
    console.log("----------------")
    
    opcion = readlineSync.question("Elige una opción (1-4): ");

    if (opcion === "1") {
        let nombre = readlineSync.question("Introduce el nombre que deseas añadir: ");
        agenda.push(nombre); 
        console.log(nombre + " ha sido añadido correctamente.");
    } 
    else if (opcion === "2") {
        console.log("----------------")
        console.log("LISTA");
        if (agenda.length === 0) { 
           
            console.log("La agenda está vacía.");
            
        } else {
            for (let i = 0; i < agenda.length; i++) { 
                
                console.log((i + 1) + ". " + agenda[i]); 
                
            }
        }
        console.log("----------------")
    } 
    else if (opcion === "3") {
        console.log("----------------")
        console.log("ELIMINAR CONTACTO");
        if (agenda.length === 0) { 
           
            console.log("No hay contactos para eliminar.");
          
        } else {
            for (let i = 0; i < agenda.length; i++) { 
                console.log((i + 1) + ". " + agenda[i]); 
            }
          
            let numeroStr = readlineSync.question("Introduce el número del contacto: ");
           
            let indice = parseInt(numeroStr) - 1; 

           
            if (indice >= 0 && indice < agenda.length) { 
                let eliminado = agenda.splice(indice, 1); 
            
                console.log("> Contacto " + eliminado + " eliminado.");
             
            } else {
             
                console.log("> Número de contacto no válido.");
             
            }
        }
        console.log("----------------")
    } 
    else if (opcion === "4") {
        console.log("----------------")
        console.log("Saliendo de la agenda. ¡Adios!");
        console.log("----------------")
    } 
    else {
        console.log("----------------")
        console.log("Opción no válida. Por favor, elige entre 1 y 4.");
        console.log("----------------")
    }

} while (opcion !== "4");