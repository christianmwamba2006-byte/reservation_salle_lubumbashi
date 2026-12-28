const utilisateur = JSON.parse(localStorage.getItem("utilisateur"));

if (!utilisateur) {
    window.location.href = "connexion.html";
}

// Variables pour stocker l'état des notifications locales pour le filtrage
let toutesNotifications = [];
let filtreActuel = "filter-all";

chargerNotifications();

/*************************************************/
/* CHARGER LES NOTIFICATIONS */
/*************************************************/
async function chargerNotifications() {
    try {
        const response = await fetch(
            "http://localhost:8080/notifications/" + utilisateur.idUtilisateur
        );
        
        if (!response.ok) {
            throw new Error("Erreur lors du chargement des notifications");
        }

        toutesNotifications = await response.json();
        
        // On applique le filtre actif pour que l'affichage reste cohérent après une action
        filtrerEtAfficher();

    } catch (error) {
        console.error(error);
        const liste = document.getElementById("listeNotifications");
        liste.innerHTML = `<div class="alert alert-danger">Erreur de connexion avec le serveur.</div>`;
    }
}

/*************************************************/
/* AFFICHAGE AVEC FILTRE */
/*************************************************/
function filtrerEtAfficher() {
    let notificationsAfiltrer = [];

    if (filtreActuel === "filter-all") {
        notificationsAfiltrer = [...toutesNotifications];
    } else if (filtreActuel === "filter-unread") {
        notificationsAfiltrer = toutesNotifications.filter(n => !n.lue);
    } else if (filtreActuel === "filter-read") {
        notificationsAfiltrer = toutesNotifications.filter(n => n.lue);
    }

    afficherNotifications(notificationsAfiltrer);
}

/*************************************************/
/* RENDU HTML */
/*************************************************/
function afficherNotifications(notifications) {
    const liste = document.getElementById("listeNotifications");
    liste.innerHTML = "";

    if (notifications.length === 0) {
        liste.innerHTML = `
        <div class="empty text-center p-4">
            Vous n'avez aucun message dans cette catégorie.
        </div>
        `;
        return;
    }

    notifications.forEach(notification => {
        liste.innerHTML += `
        <div class="notification-card ${notification.lue ? "" : "non-lue"} mb-3 p-3" 
             style="cursor: pointer;"
             onclick="ouvrirNotification(${notification.idNotification})">
            <h4>${notification.titre}</h4>
            <p class="mb-1">${notification.message}</p>
            <small class="text-muted">${notification.dateCreation}</small>
        </div>
        `;
    });
}

/*************************************************/
/* GESTION DES FILTRES (ÉCOUTEURS HTML) */
/*************************************************/
document.querySelectorAll(".btn-filter").forEach(btn => {
    btn.addEventListener("click", function () {
        // Gestion visuelle de la classe active sur les boutons
        document.querySelector(".btn-filter.active").classList.remove("active");
        this.classList.add("active");

        // Assigner le filtre et rafraîchir la liste
        filtreActuel = this.id;
        filtrerEtAfficher();
    });
});

/*************************************************/
/* ACTIONS : MARQUER COMME LUE / SUPPRIMER */
/*************************************************/

// Action au clic sur une carte
async function ouvrirNotification(idNotification) {
    try {
        await fetch(
            "http://localhost:8080/notifications/" + idNotification,
            { method: "PUT" }
        );
        chargerNotifications();
    } catch (error) {
        console.error("Impossible de marquer la notification comme lue :", error);
    }
}

// Tout marquer comme lu (Ajusté pour le backend)
document.getElementById("btn-mark-all").addEventListener("click", async () => {
    try {
        const reponse = await fetch(
            "http://localhost:8080/notifications/toutLu/" + utilisateur.idUtilisateur,
            { method: "PUT" }
        );
        
        if (reponse.ok) {
            chargerNotifications();
        } else {
            alert("Erreur lors de la mise à jour des notifications.");
        }
    } catch (error) {
        console.error(error);
        alert("Erreur réseau.");
    }
});

// Supprimer les notifications lues (Ajusté pour le backend)
document.getElementById("btn-delete-read").addEventListener("click", async () => {
    if (!confirm("Voulez-vous vraiment supprimer toutes les notifications lues ?")) {
        return;
    }

    try {
        const reponse = await fetch(
            "http://localhost:8080/notifications/lues/" + utilisateur.idUtilisateur,
            { method: "DELETE" }
        );

        if (reponse.ok) {
            chargerNotifications();
        } else {
            alert("Erreur lors de la suppression des messages lus.");
        }
    } catch (error) {
        console.error(error);
        alert("Erreur réseau.");
    }
});
