// ===============================
// UTILISATEUR CONNECTÉ
// ===============================

const utilisateur =
JSON.parse(localStorage.getItem("utilisateur"));

if (!utilisateur) {

    alert("Veuillez vous connecter.");

    window.location.href = "connexion.html";

}

// ===============================
// REMPLIR LE FORMULAIRE
// ===============================

document.getElementById("nom").value =
utilisateur.nom || "";

document.getElementById("prenom").value =
utilisateur.prenom || "";

document.getElementById("email").value =
utilisateur.email || "";

document.getElementById("telephone").value =
utilisateur.telephone || "";

document.getElementById("biographie").value =
utilisateur.biographie || "";

document.getElementById("ville").value =
utilisateur.ville || "";

document.getElementById("langues").value =
utilisateur.langues || "";

if(utilisateur.photo_profil){

    document.getElementById("photoProfil").src =
    utilisateur.photo_profil;

}

// ===============================
// MODIFIER LE PROFIL
// ===============================

document.getElementById("btnUpdate")

.addEventListener("click", function(){

    const utilisateurModifie = {

        nom: document.getElementById("nom").value,

        prenom: document.getElementById("prenom").value,

        email: document.getElementById("email").value,

        telephone: document.getElementById("telephone").value,

        biographie: document.getElementById("biographie").value,

        ville: document.getElementById("ville").value,

        langues: document.getElementById("langues").value

    };

    fetch("http://localhost:8080/utilisateurs/" + utilisateur.id_utilisateur,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(utilisateurModifie)

    })

    .then(response=>response.json())

    .then(data=>{

        localStorage.setItem(

            "utilisateur",

            JSON.stringify(data)

        );

        alert("Profil mis à jour avec succès.");

    })

    .catch(error=>{

        console.error(error);

        alert("Erreur lors de la mise à jour.");

    });

});
// ===============================
// SUPPRIMER LE COMPTE
// ===============================

document.getElementById("btnDelete")

.addEventListener("click",function(){

    if(!confirm("Voulez-vous vraiment supprimer votre compte ?")){

        return;

    }

    fetch("http://localhost:8080/utilisateurs/"+utilisateur.id_utilisateur,{

        method:"DELETE"

    })

    .then(()=>{

        localStorage.removeItem("utilisateur");

        alert("Compte supprimé.");

        window.location.href="index.html";

    });

});
// ===============================
// RETOUR EN HAUT
// ===============================

document.getElementById("btnTop")

.addEventListener("click",function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});