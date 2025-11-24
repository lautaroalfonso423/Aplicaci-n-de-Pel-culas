
const jsToHtml = require("./jsToHtml.js")
const axios = require("axios")

// $.get("https://students-api.up.railway.app/movies", (res) => {
//   const data = res.data; 
//    const arrayHtmlCards = data.map(jsToHtml);
//    arrayHtmlCards.forEach(htmlMovies => cardsContainer.appendChild(htmlMovies));
// })


// const httpLogin = axios.get("https://students-api.up.railway.app/movies")


// httpLogin 
// .then((res) => {

//   const data = res.data; 
//   const arrayHtmlCards = data.map(jsToHtml);
//   arrayHtmlCards.forEach(htmlMovies => cardsContainer.appendChild(htmlMovies));

//   return ("La solicitud se tomo con exito", data);
// })

// .catch((err)=>{
//   alert("Hubo un error en la solicitud", err)
// })




const getMoviesData = async () => {

  try {

    const { data } = await axios.get("http://localhost:3000/movies")
    const dataMovies = data;
    const arrayHtmlCards = dataMovies.map(jsToHtml);
    arrayHtmlCards.forEach(htmlMovies => cardsContainer.appendChild(htmlMovies));

  } catch (error) {
    alert("Hubo un error en la solicitud, vuelva mas tarde", error)
  }

};

getMoviesData()



