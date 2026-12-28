let salle = null;

const params = new URLSearchParams(window.location.search);
const idSalle = params.get("id");

// 1. Fonction pour afficher les messages sans utiliser alert()
function afficherMessage(message, type) {
    const zone = document.getElementById("messageReservation");
    if (zone) {
        zone.className = type === "success" ? "message-success" : "message-error";
        zone.innerHTML = message;
        zone.style.display = "block"; // Affiche la zone
    } else {
        console.warn(message);
    }
}

async function chargerDetailSalle() {
    if (!idSalle) {
        window.location.href = "index.html";
        return;
    }

    try {
        // 1. Récupération des données depuis le backend
        const reponse = await fetch("http://localhost:8080/salles/" + idSalle);

        if (!reponse.ok) {
            throw new Error("Impossible de charger la salle.");
        }

        salle = await reponse.json();

        // 2. Formatage du numéro de téléphone (Remplacer 0 par 243)
        let telephone = salle.proprietaire.telephone;
        telephone = telephone.replace(/^0/, "243");

        // 3. Remplissage des informations textuelles
        document.getElementById("nomSalle").textContent = salle.nomSalle;
        document.getElementById("description").textContent = salle.description;
        document.getElementById("adresse").textContent = salle.adresse;
        document.getElementById("commune").textContent = salle.commune;
        document.getElementById("capacite").textContent = salle.capacite;
        document.getElementById("prix").textContent = salle.prix;
        document.getElementById("devise").textContent = salle.devise ?? "USD";
        document.getElementById("proprietaireNom").textContent = salle.proprietaire.prenom + " " + salle.proprietaire.nom;
        document.getElementById("telephone").textContent = telephone; // Affichage du numéro formaté
        document.getElementById("email").textContent = salle.proprietaire.email;

        // 4. Configuration du bouton WhatsApp
        const messageWhatsapp = `Bonjour ${salle.proprietaire.prenom},\n\nJe suis intéressé par votre salle "${salle.nomSalle}" que j'ai trouvée sur SalleLubumbashi.\n\nJ'aimerais connaître sa disponibilité.\n\nMerci.`;
        const urlWhatsapp = `https://wa.me/${telephone}?text=${encodeURIComponent(messageWhatsapp)}`;
        const btnWhatsapp = document.getElementById("btnWhatsapp");
        if (btnWhatsapp) {
            btnWhatsapp.href = urlWhatsapp;
        }

        // 5. Gestion des équipements
        const listeEquipements = document.getElementById("listeEquipements");
        listeEquipements.innerHTML = "";

        if (salle.equipements && salle.equipements.length > 0) {
            salle.equipements.forEach(equipement => {
                listeEquipements.innerHTML += `
                    <li class="py-1 text-secondary fs-6 border-bottom border-light">
                        ${equipement.nom}
                    </li>
                `;
            });
        } else {
            listeEquipements.innerHTML = `
                <li class="py-1 text-muted fs-6 fst-italic">
                    Aucun équipement renseigné.
                </li>
            `;
        }

        // 6. Gestion de l'image
        const image = document.getElementById("imageSalle");
        if (salle.imagePrincipale && salle.imagePrincipale.trim() !== "") {
            image.src = salle.imagePrincipale;
        } else {
            image.src = "images/salle-default.jpg";
        }

        // 7. Gestion de la disponibilité
        const badge = document.getElementById("disponibilite");
        if (salle.disponibilite) {
            badge.className = "badge bg-success";
            badge.textContent = "Salle active";
        } else {
            badge.className = "badge bg-danger";
            badge.textContent = "Salle désactivée";
        }

        // 8. Lien de réservation
        const btnReservation = document.getElementById("btnReservation");
        if (btnReservation) {
            btnReservation.href = "reservation.html?id=" + salle.idSalle;
        }

    } catch (erreur) {
        console.error(erreur);
        afficherMessage("Impossible de charger cette salle.", "error");
    }
}

// Gestion de la soumission du formulaire de réservation
const formReservation = document.getElementById("formReservation");
if (formReservation) {
    formReservation.addEventListener("submit", async function(e) {
        e.preventDefault();

        // Réinitialiser la zone de message à chaque soumission
        const zone = document.getElementById("messageReservation");
        if (zone) zone.style.display = "none";

        const utilisateur = JSON.parse(localStorage.getItem("utilisateur"));

        if (!utilisateur) {
            afficherMessage("Veuillez vous connecter pour effectuer une réservation.", "error");
            return;
        }

        const reservation = {
            dateEvenement: document.getElementById("dateEvenement").value,
            heureDebut: document.getElementById("heureDebut").value,
            heureFin: document.getElementById("heureFin").value,
            nombrePersonnes: parseInt(document.getElementById("nombrePersonnes").value),
            client: {
                idUtilisateur: utilisateur.idUtilisateur
            },
            salle: {
                idSalle: salle.idSalle
            }
        };

        try {
            // NOUVELLE LOGIQUE INTÉGRÉE ICI
            const response = await fetch("http://localhost:8080/reservations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(reservation)
            });

            if (response.ok) {
                // On récupère la réservation créée renvoyée par le backend (bloque scope)
                const reservationCreee = await response.json(); 

                afficherMessage(
                    "Votre réservation a été enregistrée avec succès.",
                    "success"
                );
                
                // On vide le formulaire après un succès
                formReservation.reset(); 
            } else {
                const message = await response.text();
                afficherMessage(message, "error");
            }
        } catch (erreurReseau) {
            console.error("Erreur de connexion:", erreurReseau);
            afficherMessage("Erreur lors de la communication avec le serveur.", "error");
        }
    });
}

// Lancement de la fonction au chargement du script
chargerDetailSalle();