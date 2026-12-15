async function afficherFilm() {
    const id = new URLSearchParams(window.location.search).get("id");

    // plot=full pour grand résumé
    const reponse = await fetch(API_URL + "&i=" + id + "&plot=full");
    const film = await reponse.json();

    document.getElementById("film").innerHTML = `
        <h2>${film.Title}</h2>
        <img src="${film.Poster}">
        <p><b>Genre :</b> ${film.Genre}</p>
        <p><b>Acteurs :</b> ${film.Actors}</p>
        <p><b>Résumé :</b> ${film.Plot}</p>
    `;
}
