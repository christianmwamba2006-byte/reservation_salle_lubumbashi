const params = new URLSearchParams(window.location.search);

const idSalle = params.get("id");

let salle = null;

let imageSelectionnee = null;

chargerSalle();

chargerEquipements();

/******************************************/
/* CHARGER LA SALLE */
/******************************************/

async function chargerSalle(){

    try{

        const reponse = await fetch(

            "http://localhost:8080/salles/" + idSalle

        );

        salle = await reponse.json();

        document.getElementById("nomSalle").value = salle.nomSalle;

        document.getElementById("description").value = salle.description;

        document.getElementById("adresse").value = salle.adresse;

        document.getElementById("commune").value = salle.commune;

        document.getElementById("capacite").value = salle.capacite;

        document.getElementById("prix").value = salle.prix;

        document.getElementById("devise").value =

        salle.devise || "USD";

        document.getElementById("previewImage").src =

        salle.imagePrincipale ||

        "images/salle-default.jpg";

    }

    catch(e){

        console.error(e);

        alert("Impossible de charger cette salle.");

    }

}

/******************************************/
/* CHARGER LES EQUIPEMENTS */
/******************************************/

async function chargerEquipements(){

    try{

        const reponse = await fetch(

            "http://localhost:8080/equipements"

        );

        const equipements = await reponse.json();

        const liste =

        document.getElementById("listeEquipements");

        liste.innerHTML="";

        equipements.forEach(equipement=>{

            const coche =

            salle && salle.equipements

            ?

            salle.equipements.some(

                e=>e.idEquipement===equipement.idEquipement

            )

            :

            false;

            liste.innerHTML+=`

<div class="col-md-4 mb-2">

<div class="form-check">

<input

class="form-check-input"

type="checkbox"

value="${equipement.idEquipement}"

id="eq${equipement.idEquipement}"

${coche?"checked":""}>

<label

class="form-check-label"

for="eq${equipement.idEquipement}">

${equipement.nom}

</label>

</div>

</div>

`;

        });

    }

    catch(e){

        console.error(e);

    }

}

/******************************************/
/* PREVIEW IMAGE */
/******************************************/

document

.getElementById("imagePrincipale")

.addEventListener("change",function(){

    imageSelectionnee=this.files[0];

    if(!imageSelectionnee)return;

    const lecteur=new FileReader();

    lecteur.onload=function(e){

        document

        .getElementById("previewImage")

        .src=e.target.result;

    }

    lecteur.readAsDataURL(imageSelectionnee);

});

/******************************************/
/* ENREGISTRER */
/******************************************/

document

.getElementById("formModifierSalle")

.addEventListener("submit",async function(e){

    e.preventDefault();

    salle.nomSalle=

    document.getElementById("nomSalle").value;

    salle.description=

    document.getElementById("description").value;

    salle.adresse=

    document.getElementById("adresse").value;

    salle.commune=

    document.getElementById("commune").value;

    salle.capacite=

    parseInt(document.getElementById("capacite").value);

    salle.prix=

    parseFloat(document.getElementById("prix").value);

    salle.devise=

    document.getElementById("devise").value;

    const cases =

    document.querySelectorAll(

        "#listeEquipements input:checked"

    );

    salle.equipements=[];

    cases.forEach(c=>{

        salle.equipements.push({

            idEquipement:parseInt(c.value)

        });

    });

    try{

        const reponse = await fetch(

            "http://localhost:8080/salles/"+idSalle,

            {

                method:"PUT",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify(salle)

            }

        );

        if(!reponse.ok){

            throw new Error();

        }

        alert("Salle modifiée avec succès.");

        window.location.href="mesSalles.html";

    }

    catch(e){

        console.error(e);

        alert("Impossible de modifier cette salle.");

    }

});