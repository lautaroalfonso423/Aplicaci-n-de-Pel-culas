cardsContainer = document.querySelector("#cardsContainer");

const jsToHtml = (objetosMovies) => {

    const button = document.createElement("button");
    const img = document.createElement("img");
    const h1 = document.createElement("h1");
    const div = document.createElement("div");
    const h2 = document.createElement("h2")
    const h3 = document.createElement("h3")
    const h4 = document.createElement("h4")
    const h5 = document.createElement("h5")

    img.src = objetosMovies.poster
    img.classList.add("cardImg");
    img.alt = objetosMovies.title;

    h1.innerText = objetosMovies.title;
    button.innerText = "ver ahora";

    h2.innerText = objetosMovies.year;
    h3.innerText = objetosMovies.director;
    h4.innerText = objetosMovies.duration;
    h5.innerText = objetosMovies.rate;
    cardsContainer.innerHTML = "";
    div.classList.add("card");

    div.appendChild(h1);
    div.appendChild(h2);
    div.appendChild(h3);
    div.appendChild(h4);
    div.appendChild(img);
    div.appendChild(h5);
    div.appendChild(button);

    return div;
}

module.exports = jsToHtml;
