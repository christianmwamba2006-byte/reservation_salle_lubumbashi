const utilisateur = JSON.parse(localStorage.getItem("utilisateur"));

if (!utilisateur) {
    window.location.href = "connexion.html";
}

let toutesReservations = [];
let reservationsAffichees = [];

chargerReservations();

/*************************************************/
/* CHARGER LES RESERVATIONS */
/*************************************************/
async function chargerReservations() {
    try {
        const reponse = await fetch(
            "http://localhost:8080/reservations/proprietaire/" +
            utilisateur.idUtilisateur
        );
        if (!reponse.ok) {
            throw new Error("Impossible de charger les réservations.");
        }
        toutesReservations = await reponse.json();
        reservationsAffichees = [...toutesReservations];
        afficherReservations(reservationsAffichees);
    } catch (erreur) {
        console.error(erreur);
    }
}

/*************************************************/
/* AFFICHAGE */
/*************************************************/
function afficherReservations(reservations) {
    const liste = document.getElementById("listeReservations");
    liste.innerHTML = "";

    if (reservations.length === 0) {
        liste.innerHTML = `
        <div class="col-12">
            <div class="alert alert-info text-center">
                Aucune réservation trouvée.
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

        // 1. On prépare le bouton Supprimer en amont avec la variable "r"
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
                    
                    <div class="info"><i class="bi bi-calendar-event"></i> ${r.dateEvenement}</div>
                    <div class="info"><i class="bi bi-clock"></i> ${r.heureDebut} → ${r.heureFin}</div>
                    <div class="info"><i class="bi bi-people-fill"></i> ${r.nombrePersonnes} personnes</div>
                    <div class="info"><i class="bi bi-geo-alt-fill"></i> ${r.salle.commune}</div>
                    
                    <div class="client mt-2 p-2 bg-light rounded">
                        <h6>Client</h6>
                        <p class="mb-1"><strong>${r.client.nom} ${r.client.prenom}</strong></p>
                        <p class="mb-1"><i class="bi bi-envelope"></i> ${r.client.email}</p>
                        <p class="mb-0"><i class="bi bi-telephone"></i> ${r.client.telephone}</p>
                    </div>
                    
                    <div class="mt-3">
                        <span class="badge bg-${badge}">${r.statut}</span>
                    </div>
                    
                    <div class="actions mt-3 d-flex gap-2 flex-wrap">
                        ${r.statut === "EN_ATTENTE" ? `
                            <button class="btn btn-success" onclick="changerStatut(${r.idReservation}, 'accepter')">
                                <i class="bi bi-check-circle"></i> Accepter
                            </button>
                            <button class="btn btn-danger" onclick="changerStatut(${r.idReservation}, 'refuser')">
                                <i class="bi bi-x-circle"></i> Refuser
                            </button>
                        ` : ""}
                        
                        ${boutonSupprimer}
                    </div>
                </div>
            </div>
        </div>
        `;
    });
}

/*************************************************/
/* CHANGER LE STATUT */
/*************************************************/
async function changerStatut(id, action) {
    try {
        const reponse = await fetch(
            "http://localhost:8080/reservations/" + id + "/" + action,
            { method: "PUT" }
        );
        if (!reponse.ok) {
            throw new Error();
        }
        chargerReservations();
    } catch {
        alert("Impossible de modifier cette réservation.");
    }
}

/*************************************************/
/* RECHERCHE */
/*************************************************/
document.getElementById("recherche").addEventListener("keyup", function () {
    const texte = this.value.toLowerCase();
    const resultat = toutesReservations.filter(r =>
        (r.client.nom + " " + r.client.prenom).toLowerCase().includes(texte)
    );
    afficherReservations(resultat);
});

/*************************************************/
/* FILTRES */
/*************************************************/
document.querySelectorAll(".filtre").forEach(btn => {
    btn.addEventListener("click", function () {
        const filtre = this.dataset.filtre;
        if (filtre === "TOUTES") {
            reservationsAffichees = [...toutesReservations];
        } else {
            reservationsAffichees = toutesReservations.filter(r => r.statut === filtre);
        }
        afficherReservations(reservationsAffichees);
    });
});

/*************************************************/
/* SUPPRIMER */
/*************************************************/
async function supprimerReservation(id) {
    if (!confirm("Voulez-vous supprimer cette réservation ?")) {
        return;
    }

    try {
        const reponse = await fetch(
            "http://localhost:8080/reservations/" + id,
            { method: "DELETE" }
        );

        if (reponse.ok) {
            chargerReservations();
        } else {
            alert("Erreur lors de la suppression.");
        }
    } catch (error) {
        console.error(error);
        alert("Erreur réseau lors de la suppression.");
    }
}