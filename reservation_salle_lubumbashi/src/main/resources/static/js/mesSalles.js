const utilisateur = JSON.parse(localStorage.getItem("utilisateur"));

if (!utilisateur) {

    window.location.href = "connexion.html";

}

let toutesLesSalles = [];

chargerMesSalles();

/********************************************/
/* CHARGER LES SALLES */
/********************************************/

async function chargerMesSalles() {

    try {

        const reponse = await fetch(

            "http://localhost:8080/salles/proprietaire/" +

            utilisateur.idUtilisateur

        );

        if (!reponse.ok) {

            throw new Error();

        }

        toutesLesSalles = await reponse.json();

        afficherSalles(toutesLesSalles);

    }

    catch (erreur) {

        console.error(erreur);

        alert("Impossible de charger vos salles.");

    }

}

/********************************************/
/* AFFICHER LES SALLES */
/********************************************/

function afficherSalles(salles) {

    const liste = document.getElementById("listeSalles");

    liste.innerHTML = "";

    if (salles.length === 0) {

        liste.innerHTML = `

<div class="col-12">

<div class="alert alert-info text-center">

Vous n'avez encore ajouté aucune salle.

</div>

</div>

`;

        return;

    }

    salles.forEach(salle => {

        liste.innerHTML += `

<div class="col-lg-4">

<div class="card h-100">

<img

class="photoSalle"

src="${salle.imagePrincipale || 'images/salle-default.jpg'}">

<div class="card-body">

<h4 class="card-title">

${salle.nomSalle}

</h4>

<div class="info">

<i class="bi bi-geo-alt-fill"></i>

${salle.adresse}

</div>

<div class="info">

<i class="bi bi-building"></i>

${salle.commune}

</div>

<div class="info">

<i class="bi bi-people-fill"></i>

${salle.capacite} personnes

</div>

<div class="prix">

${salle.prix}

${salle.devise || "USD"}

</div>

<div class="mt-3">

${
salle.disponibilite

?

'<span class="badge bg-success">Disponible</span>'

:

'<span class="badge bg-danger">Indisponible</span>'

}

</div>

<div class="actions">

<a

href="detailSalle.html?id=${salle.idSalle}"

class="btn btn-primary">

<i class="bi bi-eye"></i>

Voir

</a>

<a

href="modifierSalle.html?id=${salle.idSalle}"

class="btn btn-warning">

<i class="bi bi-pencil"></i>

Modifier

</a>

<button

class="btn btn-danger"

onclick="supprimerSalle(${salle.idSalle})">

<i class="bi bi-trash"></i>

Supprimer

</button>

</div>

</div>

</div>

</div>

`;

    });

}

/********************************************/
/* RECHERCHE */
/********************************************/

document.getElementById("recherche")

.addEventListener("keyup", function () {

    const texte = this.value.toLowerCase();

    const resultat = toutesLesSalles.filter(salle =>

        salle.nomSalle

            .toLowerCase()

            .includes(texte)

    );

    afficherSalles(resultat);

});

/********************************************/
/* SUPPRIMER */
/********************************************/

async function supprimerSalle(idSalle) {

    const confirmation = confirm(

        "Voulez-vous vraiment supprimer cette salle ?"

    );

    if (!confirmation) {

        return;

    }

    try {

        const reponse = await fetch(

            "http://localhost:8080/salles/" +

            idSalle,

            {

                method: "DELETE"

            }

        );

        if (!reponse.ok) {

            throw new Error();

        }

        chargerMesSalles();

    }

    catch (erreur) {

        console.error(erreur);

        alert("Impossible de supprimer cette salle.");

    }

}