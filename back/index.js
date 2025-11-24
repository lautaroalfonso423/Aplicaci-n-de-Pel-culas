const { dbConecction } = require("./src/config/dbConfig");
const app = require("./src/server")

dbConecction()
    .then(() => {
        console.log("conexion a la DB exitosa");

        app.listen(3000, () => {
            console.log("Servidor escuchando en el puerto 3000")
        });
    })

    .catch((error) => {
        console.log(error);

    })
