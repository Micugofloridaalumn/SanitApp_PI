const { Router } = require("express");
const router = Router();

router.get("/", function (req, res){
    console.log("hola desde la consola de node");
    res.send("hola, bienvenido a la pagina principal de SanitApp")
})

router.get("/login", function (req, res){
    console.log("hola desde la consola de node \npedirá el usuario y contraseña");
    res.send("hola, bienvenido a la pagina principal de SanitApp <br> Por favor inserte el usuario y la contraseña <br> usuario: <br> contraseña:");
})

router.get("/foro", function (req, res){
    console.log("hola desde la consola de node \nEste es el foro de SanitApp");
    res.send("El centro de salud HospitalSanitApp celebra el numero de loteria que es el 121212. 'imagen'");
})

router.get("/citas", function (req, res){
    console.log("bienvenido a la lista de citas");
    res.send("Lista de citas <br>1. 08/01/2027 - 09:00 - Medicina general - Dra. García <br>2. 12/01/2027 - 10:30 - Pediatría - Dr. López <br>3. 15/01/2027 - 12:00 - Dermatología - Dra. Martínez <br>4. 20/01/2027 - 16:15 - Traumatología - Dr. Sánchez");
})





module.exports = router;