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






module.exports = router;