
const { Router } = require("express")
const moviesControllers = require("../controllers/moviesController");
const { validationMoviesData } = require("../../middlewares");



const moviesRouter = Router()

moviesRouter.get("/", moviesControllers.getAllMovies);
moviesRouter.post("/", validationMoviesData, moviesControllers.createMoviesControllers)


module.exports = moviesRouter;