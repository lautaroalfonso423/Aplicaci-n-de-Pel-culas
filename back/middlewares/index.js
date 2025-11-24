const validationMoviesData = (req, res, next) => {
    const fields = ["title", "year", "director", "duration", "genre", "rate", "poster"]

    const fieldsFilter = fields.filter(field => !req.body[field])

    if (fieldsFilter.length > 0) {
        res.status(400).json({
            message: `falta informacion para crear la pelicula: ${fieldsFilter.join(",")}`
        })
    } else {
        next()
    }
};

module.exports = {
    validationMoviesData,
}