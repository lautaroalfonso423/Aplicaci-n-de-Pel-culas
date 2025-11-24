const { Movie } = require("../../models/Movie");

module.exports = {
	getMovies: async () => {
		return await Movie.find()
	},

	createMoviesService: async (movie) => {

		return await Movie.create(movie);

	}

}


