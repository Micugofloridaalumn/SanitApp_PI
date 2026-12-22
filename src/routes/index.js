const { Router } = require("express");
const router = Router();

router.get("/", function (req, res){
    console.log("hola desde la consola de node");
    res.send("hola, bienvenido a la pagina principal de SanitApp")
})


module.exports = router;