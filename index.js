require('dotenv').config()
const http = require('http')

function requestController(req, res) {
    console.log('Bienvenidos al curso')
    // Esto es para que el navegador muestre algo
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Bienvenidos al curso - Despliegue exitoso</h1>');
}

// AQUÍ ESTABA EL ERROR: debe ser requestController con minúscula
const server = http.createServer(requestController) 

const PORT = process.env.PORT || 3000 

server.listen(PORT, function(){
    console.log("Aplicacion corriendo en: " + PORT)
})