const moviesService = require("../services/moviesService")

module.exports = {
    getAllMovies: async (req, res) => {
        try {
            const users = await moviesService.getMovies(req.body);
            res.status(200).json(users);

        } catch (error) {
            res.status(500).json({ error: "falla interna" });
        };
    },


    createMoviesControllers: async (req, res) => {


        try {
            const respuesta = await moviesService.createMoviesService(req.body);
            res.status(201).json({
                message: "la pelicula fue creada con exito",
                data: respuesta
            })

        } catch (error) {
            console.error("Error al crear la película:", error); // Muestra el error completo
            res.status(500).json({ error: "Falla interna", details: error.message });
        }

    },
}





