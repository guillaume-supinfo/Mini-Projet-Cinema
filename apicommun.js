const API_URL = "https://www.omdbapi.com/?apikey=bff253b7";

function creerCarte(film) {
    return `
        <div class="film">
            <img src="${film.Poster}">
            <h3>${film.Title}</h3>
            <a href="movie.html?id=${film.imdbID}">En savoir plus</a>
        </div>
    `;
}
