const form = document.querySelector("form");
const clearForm = document.querySelector("#clearForm")
const axios = require("axios");

form.addEventListener("submit", (e) => {
    e.preventDefault()

    const genreChecked = document.querySelectorAll('input[type="checkbox"]:checked');
    const genreList = Array.from(genreChecked).map(checkbox => checkbox.value);


    objetoMovie = {
        title: form.title.value,
        year: form.year.value,
        director: form.director.value,
        duration: `${form.durationH.value}h ${form.durationM.value}m`,
        genre: genreList,
        rate: form.rate.value,
        poster: form.poster.value,
    }



    for (const key in objetoMovie) {
        if (!objetoMovie[key]) {
            alert(`el campo ${key} es requerido`)
            return
        }
        if (objetoMovie["genre"].length === 0) {
            alert(`debe seleccionar minimo un genero`)
            return
        }

    }


    axios.post("http://localhost:3000/movies", objetoMovie)
        .then(response => {
            console.log('Película creada:', response.data);
            alert("Película creada exitosamente!");
            form.reset();
        })
        .catch(error => {
            alert(`Hubo un error al crear la película: ${error.response ? error.response.data.message : error.message}`);
        });

})

clearForm.addEventListener("click", () => {
    form.reset()
})