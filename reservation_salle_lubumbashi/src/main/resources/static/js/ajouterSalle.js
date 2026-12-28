const utilisateur = JSON.parse(localStorage.getItem("utilisateur"));

if(!utilisateur){

    window.location.href = "connexion.html";

}

if(
    utilisateur.role !== "ADMIN" &&
    utilisateur.role !== "PROPRIETAIRE"
){

    alert("Vous n'êtes pas autorisé à ajouter une salle.");

    window.location.href = "index.html";

}
const form = document.getElementById("formAjouterSalle");
const dropZone = document.getElementById("dropZone");
const imageInput = document.getElementById("imagePrincipale");
const previewImage = document.getElementById("previewImage");
let imageSelectionnee = null;

/* OUVERTURE DU SELECTEUR */
dropZone.addEventListener("click", function () {
    imageInput.click();
});

/* DRAG & DROP */
dropZone.addEventListener("dragover", function (e) {
    e.preventDefault();
    dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", function () {
    dropZone.classList.remove("dragover");
});

dropZone.addEventListener("drop", function (e) {
    e.preventDefault();
    dropZone.classList.remove("dragover");
    const fichier = e.dataTransfer.files[0];
    chargerImage(fichier);
});

/* SELECTION CLASSIQUE */
imageInput.addEventListener("change", function () {
    const fichier = this.files[0];
    chargerImage(fichier);
});

/* APERCU IMAGE */
function chargerImage(fichier) {
    if (!fichier) {
        return;
    }
    if (!fichier.type.startsWith("image/")) {
        alert("Veuillez sélectionner une image valide.");
        return;
    }
    imageSelectionnee = fichier;
    const lecteur = new FileReader();
    lecteur.onload = function (e) {
        previewImage.src = e.target.result;
        previewImage.style.display = "block";
    };
    lecteur.readAsDataURL(fichier);
    document.getElementById("infosImage").innerHTML = `
        <p><strong>Nom de l'image :</strong> ${fichier.name}</p>
        <p><strong>Taille :</strong> ${Math.round(fichier.size / 1024)} KB</p>
    `;
}

/* ENREGISTREMENT */
form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const utilisateur = JSON.parse(
        localStorage.getItem("utilisateur")
    );

    if (!utilisateur) {
        alert("Veuillez vous connecter.");
        return;
    }

    // --- INTEGRATION DU PREMIER CODE ---
    // Récupération dynamique des équipements cochés au moment du clic
    const equipementsSelectionnes = [];
    document
        .querySelectorAll('input[type="checkbox"]:checked')
        .forEach(item => {
            equipementsSelectionnes.push({
                idEquipement: parseInt(item.value)
            });
        });
    // ------------------------------------

    const salle = {
        nomSalle: document.getElementById("nomSalle").value,
        description: document.getElementById("description").value,
        adresse: document.getElementById("adresse").value,
        commune: document.getElementById("commune").value,
        capacite: parseInt(document.getElementById("capacite").value),
        prix: parseFloat(document.getElementById("prix").value),
        devise: document.getElementById("devise").value,
        disponibilite: true,
        proprietaire: {
            idUtilisateur: utilisateur.idUtilisateur
        },
        // Ajout du tableau d'équipements à l'objet envoyé au serveur
        equipements: equipementsSelectionnes
    };

    console.log(salle);
    console.log(imageSelectionnee);

    // --- CRÉATION DU FORMDATA POUR MULTIPART ---
    const formData = new FormData();

    // 1. On ajoute la salle sous forme de Blob JSON pour spécifier son type MIME
    formData.append(
        "salle",
        new Blob([JSON.stringify(salle)], { type: "application/json" })
    );

    // 2. On ajoute le fichier image s'il a été sélectionné
    if (imageSelectionnee) {
        formData.append("image", imageSelectionnee);
    }

    try {
        const reponse = await fetch(
            "http://localhost:8080/salles",
            {
                method: "POST",
                // Important : Aucun header 'Content-Type' n'est défini ici.
                // Le navigateur va générer automatiquement le boundary multipart.
                body: formData
            }
        );

        if (!reponse.ok) {
            throw new Error("Erreur lors de l'ajout de la salle.");
        }

        const resultat = await reponse.json();
        console.log(resultat);
        alert("Salle enregistrée avec succès.");
        
        form.reset();
        previewImage.src = "";
        previewImage.style.display = "none";
        imageSelectionnee = null;
    }
    catch (erreur) {
        console.error(erreur);
        alert("Impossible d'ajouter la salle.");
    }
});

async function chargerEquipements(){
    try {
        const reponse = await fetch(
            "http://localhost:8080/equipements"
        );
        const equipements = await reponse.json();
        const liste = document.getElementById("listeEquipements");
        liste.innerHTML = "";

        equipements.forEach(equipement => {
            liste.innerHTML += `
            <div class="col-md-4 mb-2">
                <div class="form-check">
                    <input
                    class="form-check-input"
                    type="checkbox"
                    value="${equipement.idEquipement}"
                    id="equipement${equipement.idEquipement}">
                    <label
                    class="form-check-label"
                    for="equipement${equipement.idEquipement}">
                        ${equipement.nom}
                    </label>
                </div>
            </div>
            `;
        });
    }
    catch(erreur) {
        console.error(erreur);
    }
}

// Chargement initial des équipements au chargement de la page
chargerEquipements();