// id IMDb de films "tendances"
const tendances = [
    "tt15239678",
    "tt6263850",
    "tt22022452",
    "tt9218128",
    "tt1262426",
    "tt15398776",
];

let page = 0;

async function afficherTendances() {
    for (let i = 0; i < tendances.length; i++) {
        const reponse = await fetch(API_URL + "&i=" + tendances[i]);
        const film = await reponse.json();
        document.getElementById("tendances").innerHTML += creerCarte(film);
    }
}

async function afficherFilms2024() {
    page = page + 1;

    // OMDb oblige de mettre un mot à chercher d'ou le &s=2024 qui cherche des films qui contiennent "2024" dans le titre/infos
    const reponse = await fetch(
        API_URL + "&s=2024&y=2024&type=movie&page=" + page,
    );
    const data = await reponse.json();

    for (let i = 0; i < data.Search.length; i++) {
        document.getElementById("films-2024").innerHTML += creerCarte(
            data.Search[i],
        );
    }
}
