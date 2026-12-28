const utilisateur = JSON.parse(localStorage.getItem("utilisateur"));

if (!utilisateur) {
    window.location.href = "connexion.html";
}

async function chargerDashboard() {

    try {

        const reponse = await fetch(
            "http://localhost:8080/dashboard/" + utilisateur.idUtilisateur
        );

        if (!reponse.ok) {
            throw new Error("Impossible de charger le tableau de bord.");
        }

        const dashboard = await reponse.json();

        // =======================
        // STATISTIQUES
        // =======================

        document.getElementById("totalEspaces").textContent =
            dashboard.totalEspaces;

        document.getElementById("totalReservations").textContent =
            dashboard.totalReservations;

        document.getElementById("reservationsEnAttente").textContent =
            dashboard.reservationsEnAttente;

        document.getElementById("reservationsAcceptees").textContent =
            dashboard.reservationsAcceptees;

        document.getElementById("reservationsRefusees").textContent =
            dashboard.reservationsRefusees;

        document.getElementById("reservationsAnnulees").textContent =
            dashboard.reservationsAnnulees;

        // =======================
        // PROCHAINE RESERVATION
        // =======================

        document.getElementById("prochaineReservation").textContent =
            dashboard.prochaineReservation;

        // =======================
        // GRAPHIQUE
        // =======================

        new Chart(
            document.getElementById("reservationChart"),
            {
                type: "line",

                data: {

                    labels: dashboard.labels,

                    datasets: [{

                        label: "Réservations",

                        data: dashboard.valeurs,

                        tension: 0.3,

                        fill: true

                    }]
                }
            }
        );

    } catch (erreur) {

        console.error(erreur);

        alert("Impossible de charger le tableau de bord.");

    }

}

chargerDashboard();