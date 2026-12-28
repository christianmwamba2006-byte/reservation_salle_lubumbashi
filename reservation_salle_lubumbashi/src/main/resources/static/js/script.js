console.log("detailSalle.js chargé");
const listeSalles = document.getElementById("liste-salles");

async function chargerSalles() {

    try {

        const reponse = await fetch("http://localhost:8080/salles");

        if (!reponse.ok) {

            throw new Error("Impossible de charger les salles.");

        }

        const salles = await reponse.json();

        listeSalles.innerHTML = "";

        salles.forEach(salle => {

            let image = "images/salle-default.jpg";

            if (salle.imagePrincipale != null && salle.imagePrincipale !== "") {

                image = salle.imagePrincipale;

            }

            const badge = salle.disponibilite

                ? '<span class="badge bg-success">Disponible</span>'

                : '<span class="badge bg-danger">Indisponible</span>';

            listeSalles.innerHTML += `

<div class="col-lg-4 col-md-6 mb-4">

    <div class="card shadow h-100 border-0">

        <img src="${image}"

             class="card-img-top"

             style="height:230px;object-fit:cover;">

        <div class="card-body">

            <h4 class="fw-bold">

                ${salle.nomSalle}

            </h4>

            <p class="text-muted">

                <i class="bi bi-geo-alt-fill"></i>

                ${salle.commune}

            </p>

            <p>

                <i class="bi bi-people-fill"></i>

                ${salle.capacite} personnes

            </p>

            <h5 class="text-danger fw-bold">

                ${salle.prix} ${salle.devise ?? "USD"}

            </h5>

            ${badge}

        </div>

        <div class="card-footer bg-white border-0">

            <a href="detailSalle.html?id=${salle.idSalle}"

               class="btn btn-danger w-100">

                Voir les détails

            </a>

        </div>

    </div>

</div>

`;

        });

    }

    catch (erreur) {

        console.error(erreur);

    }

}

chargerSalles();
document.getElementById("btnRecherche").addEventListener("click", rechercherSalle);
document.getElementById("champRecherche").addEventListener("input", rechercherSalle);

async function rechercherSalle(){

    const motCle = document.getElementById("champRecherche").value.trim();

    let url = "http://localhost:8080/salles";

    if(motCle !== ""){
        url += "/recherche?motCle=" + encodeURIComponent(motCle);
    }

    const response = await fetch(url);

    const salles = await response.json();

    afficherSalles(salles);

}
document.getElementById("champRecherche").addEventListener("input", rechercherSalle);