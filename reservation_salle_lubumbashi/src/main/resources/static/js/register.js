const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const motDePasse = document.getElementById("motDePasse").value;
        const confirmationMotDePasse = document.getElementById("confirmationMotDePasse").value;

        if (motDePasse !== confirmationMotDePasse) {
            alert("Les mots de passe ne correspondent pas.");
            return;
        }

        const utilisateur = {
            nom: document.getElementById("nom").value,
            prenom: document.getElementById("prenom").value,
            email: document.getElementById("email").value,
            telephone: document.getElementById("telephone").value,
            motDePasse: motDePasse
        };

        fetch("http://localhost:8080/utilisateurs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(utilisateur)
        })
            .then(async response => {
                const texte = await response.text();

                if (!response.ok) {
                    throw new Error(texte || "Erreur lors de la création du compte");
                }

                return texte ? JSON.parse(texte) : null;
            })
            .then(() => {
                alert("Compte créé avec succès");
                window.location.href = "connexion.html";
            })
            .catch(error => {
                console.error(error);
                alert("Erreur lors de la création du compte");
            });
    });
}