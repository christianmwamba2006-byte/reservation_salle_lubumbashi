// ================================
// RECUPERATION DES ELEMENTS
// ================================

const btnConnexion = document.getElementById("btnConnexion");
const btnInscription = document.getElementById("btnInscription");

const connexionForm = document.getElementById("connexionForm");
const inscriptionForm = document.getElementById("inscriptionForm");


// ================================
// CHANGEMENT D'ONGLET
// ================================

btnConnexion.addEventListener("click", () => {

    btnConnexion.classList.add("active");
    btnInscription.classList.remove("active");

    connexionForm.classList.remove("hidden");
    inscriptionForm.classList.add("hidden");

});


btnInscription.addEventListener("click", () => {

    btnInscription.classList.add("active");
    btnConnexion.classList.remove("active");

    inscriptionForm.classList.remove("hidden");
    connexionForm.classList.add("hidden");

});



// ================================
// AFFICHER / MASQUER MOT DE PASSE
// ================================

function gererMotDePasse(idInput, idIcone){

    const input = document.getElementById(idInput);

    const icone = document.getElementById(idIcone);

    icone.addEventListener("click", ()=>{

        if(input.type==="password"){

            input.type="text";

            icone.classList.remove("bi-eye");

            icone.classList.add("bi-eye-slash");

        }

        else{

            input.type="password";

            icone.classList.remove("bi-eye-slash");

            icone.classList.add("bi-eye");

        }

    });

}


gererMotDePasse("motDePasseConnexion","toggleConnexion");

gererMotDePasse("motDePasse","toggleInscription");

gererMotDePasse("confirmation","toggleConfirmation");
// ===================================
// CONNEXION
// ===================================

const formConnexion = document.getElementById("formConnexion");

formConnexion.addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.getElementById("emailConnexion").value.trim();

    const motDePasse = document.getElementById("motDePasseConnexion").value;

    try {

        const response = await fetch("http://localhost:8080/utilisateurs/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                email: email,

                motDePasse: motDePasse

            })

        });

        if (!response.ok) {

            throw new Error("Email ou mot de passe incorrect.");

        }

        const utilisateur = await response.json();

        localStorage.setItem("utilisateur", JSON.stringify(utilisateur));

        afficherNotification("Connexion réussie.", "success");

        setTimeout(() => {

            window.location.href = "dashboard.html";

        }, 1000);

    }

    catch (erreur) {

        afficherNotification(erreur.message, "error");

    }

});
// ===================================
// INSCRIPTION
// ===================================

const formInscription = document.getElementById("formInscription");

formInscription.addEventListener("submit", async function (e) {

    e.preventDefault();

    const utilisateur = {

        nom: document.getElementById("nom").value,

        prenom: document.getElementById("prenom").value,

        telephone: document.getElementById("telephone").value,

        email: document.getElementById("email").value,

        motDePasse: document.getElementById("motDePasse").value

    };

    const confirmation = document.getElementById("confirmation").value;

    if (utilisateur.motDePasse !== confirmation) {

        afficherNotification("Les mots de passe ne correspondent pas.", "error");

        return;

    }

    try {

        const response = await fetch("http://localhost:8080/utilisateurs", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(utilisateur)

        });

        if (!response.ok) {

            const message = await response.text();

            throw new Error(message);

        }

        afficherNotification(

            "Compte créé avec succès. Connectez-vous.",

            "success"

        );

        formInscription.reset();

        btnConnexion.click();

    }

    catch (erreur) {

        afficherNotification(erreur.message, "error");

    }

});
function afficherNotification(message, type) {

    const notification = document.getElementById("notificationAuth");

    notification.innerHTML = message;

    notification.className = type;

    notification.style.display = "block";

    setTimeout(() => {

        notification.style.display = "none";

    }, 4000);

}