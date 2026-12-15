let page = 1;

function nouvelleRecherche() {
    page = 1;
    document.getElementById("resultats").innerHTML = "";
    chercher();
}

function pageSuivante() {
    page = page + 1;
    chercher();
}

async function chercher() {
    const texte = document.getElementById("recherche").value;
    const reponse = await fetch(API_URL + "&s=" + texte + "&page=" + page);
    const data = await reponse.json();

    for (let i = 0; i < data.Search.length; i++) {
        document.getElementById("resultats").innerHTML += creerCarte(
            data.Search[i],
        );
    }
}
