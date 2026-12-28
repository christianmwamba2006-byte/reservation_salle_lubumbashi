const utilisateur = JSON.parse(
    localStorage.getItem("utilisateur")
);

if (!utilisateur) {
    window.location.href = "connexion.html";
}

let toutesReservations = [];
let reservationsAffichees = [];

chargerReservations();

/****************************************************/
/* CHARGER LES RESERVATIONS */
/****************************************************/
async function chargerReservations() {
    try {
        const reponse = await fetch(
            "http://localhost:8080/reservations/client/" +
            utilisateur.idUtilisateur
        );
        if (!reponse.ok) {
            throw new Error();
        }
        toutesReservations = await reponse.json();
        reservationsAffichees = [...toutesReservations];
        afficherReservations(reservationsAffichees);
    } catch (erreur) {
        console.error(erreur);
    }
}

/****************************************************/
/* AFFICHER */
/****************************************************/
function afficherReservations(reservations) {
    const liste = document.getElementById("listeReservations");
    liste.innerHTML = "";

    if (reservations.length === 0) {
        liste.innerHTML = `
        <div class="col-12">
            <div class="alert alert-info text-center">
                Vous n'avez encore effectué aucune réservation.
            </div>
        </div>
        `;
        return;
    }

    reservations.forEach(r => {
        let badge = "secondary";
        switch (r.statut) {
            case "EN_ATTENTE":
                badge = "warning";
                break;
            case "ACCEPTEE":
                badge = "success";
                break;
            case "REFUSEE":
                badge = "danger";
                break;
            case "ANNULEE":
                badge = "dark";
                break;
        }

        // 1. On prépare le bouton Supprimer en amont
        let boutonSupprimer = "";
        if (r.statut === "EN_ATTENTE" || r.statut === "REFUSEE" || r.statut === "ANNULEE") {
            boutonSupprimer = `
                <button class="btn btn-outline-danger" onclick="supprimerReservation(${r.idReservation})">
                    <i class="bi bi-trash"></i> Supprimer
                </button>
            `;
        }

        // 2. On injecte le HTML proprement
        liste.innerHTML += `
        <div class="col-lg-6 mb-4">
            <div class="card">
                <img class="photoSalle" src="${r.salle.imagePrincipale || 'images/salle-default.jpg'}" alt="Photo de la salle">
                <div class="card-body">
                    <h4 class="card-title">${r.salle.nomSalle}</h4>
                    
                    <div class="info"><i class="bi bi-geo-alt-fill"></i> ${r.salle.adresse}</div>
                    <div class="info"><i class="bi bi-building"></i> ${r.salle.commune}</div>
                    <div class="info"><i class="bi bi-calendar-event"></i> ${r.dateEvenement}</div>
                    <div class="info"><i class="bi bi-clock"></i> ${r.heureDebut} → ${r.heureFin}</div>
                    <div class="info"><i class="bi bi-people-fill"></i> ${r.nombrePersonnes} personnes</div>
                    
                    <div class="prix">${r.salle.prix} ${r.salle.devise || "USD"}</div>
                    
                    <div class="mt-3">
                        <span class="badge bg-${badge}">${r.statut}</span>
                    </div>
                    
                    <div class="actions mt-3 d-flex gap-2">
                        <a href="detailSalle.html?id=${r.salle.idSalle}" class="btn btn-primary">
                            <i class="bi bi-eye"></i> Voir la salle
                        </a>
                        
                        ${r.statut === "EN_ATTENTE" ? `
                            <button class="btn btn-danger" onclick="annulerReservation(${r.idReservation})">
                                <i class="bi bi-x-circle"></i> Annuler
                            </button>
                        ` : ""}
                        
                        ${boutonSupprimer}
                    </div>
                </div>
            </div>
        </div>
        `;
    }); // <-- Fermeture correcte du forEach
} // <-- Fermeture correcte de afficherReservations

/****************************************************/
/* ANNULER */
/****************************************************/
async function annulerReservation(id) {
    if (!confirm("Voulez-vous annuler cette réservation ?")) {
        return;
    }
    try {
        const reponse = await fetch(
            "http://localhost:8080/reservations/" + id + "/annuler",
            { method: "PUT" }
        );
        if (!reponse.ok) {
            throw new Error();
        }
        chargerReservations();
    } catch (erreur) {
        alert("Impossible d'annuler cette réservation.");
    }
}

/****************************************************/
/* RECHERCHE */
/****************************************************/
document.getElementById("recherche").addEventListener("keyup", function () {
    const texte = this.value.toLowerCase();
    const resultat = toutesReservations.filter(r => // Changé ici pour chercher sur toutes les réservations
        r.salle.nomSalle.toLowerCase().includes(texte)
    );
    afficherReservations(resultat);
});

/****************************************************/
/* FILTRES */
/****************************************************/
document.querySelectorAll(".filtre").forEach(btn => {
    btn.addEventListener("click", function () {
        const filtre = this.dataset.filtre;
        if (filtre === "TOUTES") {
            reservationsAffichees = [...toutesReservations];
        } else {
            reservationsAffichees = toutesReservations.filter(
                r => r.statut === filtre
            );
        }
        afficherReservations(reservationsAffichees);
    });
});

/****************************************************/
/* SUPPRIMER */
/****************************************************/
async function supprimerReservation(id) {
    const confirmation = confirm("Voulez-vous vraiment supprimer cette réservation ?");
    if (!confirmation) {
        return;
    }

    try {
        const reponse = await fetch(
            "http://localhost:8080/reservations/" + id,
            { method: "DELETE" }
        );

        if (!reponse.ok) {
            throw new Error("Erreur de suppression");
        }

        alert("Réservation supprimée avec succès.");
        chargerReservations(); // <-- Correction : Appelle bien chargerReservations()
    } catch (error) {
        console.error(error);
        alert("Impossible de supprimer la réservation.");
    }
}