const utilisateur = JSON.parse(localStorage.getItem("utilisateur"));

const menuUtilisateur = document.getElementById("menuUtilisateur");
const zoneNotifications = document.getElementById("zoneNotifications");

const menuMesSalles = document.getElementById("menuMesSalles");
const menuAjouterSalle = document.getElementById("menuAjouterSalle");
const lienReservations = document.getElementById("lienReservations");

// ==========================
// UTILISATEUR NON CONNECTE
// ==========================

if (!utilisateur) {

    menuUtilisateur.innerHTML = `

        <a href="auth.html"
           class="btn btn-outline-light me-2">

            login

        </a>

    `;

}


// ==========================
// UTILISATEUR CONNECTE
// ==========================

else {

    if(utilisateur.role === "CLIENT"){

        menuAjouterSalle.style.display = "none";

    }

    menuUtilisateur.innerHTML = `

<div class="dropdown me-3">

<button

class="btn position-relative"

data-bs-toggle="dropdown">

<i class="bi bi-bell-fill text-white fs-4"></i>

<span

id="badgeNotification"

class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">

0

</span>

</button>

<ul

class="dropdown-menu dropdown-menu-end"

style="width:360px;">

<li class="dropdown-header">

Notifications

</li>

<li><hr class="dropdown-divider"></li>

<div id="listeNotifications">

<li class="dropdown-item text-center">

Chargement...

</li>

</div>

<li><hr class="dropdown-divider"></li>

<li>

<a

class="dropdown-item text-center fw-bold"

href="notifications.html">

<i class="bi bi-envelope"></i>

Voir toutes les notifications

</a>

</li>

</ul>

</div>


<div class="dropdown">

<button

class="btn btn-light dropdown-toggle"

data-bs-toggle="dropdown">

${utilisateur.prenom}

</button>

<ul class="dropdown-menu dropdown-menu-end">

${
utilisateur.role === "PROPRIETAIRE"
?

`

<li>

<a class="dropdown-item"

href="dashboard.html">

<i class="bi bi-speedometer2"></i>

Tableau de bord

</a>

</li>
<li>

<a class="dropdown-item"

href="ajouterSalle.html">

<i class="bi bi-plus-circle"></i>

ajouter salle

</a>

</li>

<li>

<a class="dropdown-item"

href="mesSalles.html">

<i class="bi bi-building"></i>

Mes salles

</a>

</li>

<li>

<a class="dropdown-item"

href="reservation.html">

<i class="bi bi-calendar-check"></i>

Mes réservations

</a>

</li>

`

:

`

<li>

<a class="dropdown-item"

href="dashboardClient.html">

<i class="bi bi-speedometer2"></i>

Mes réservations

</a>

</li>
<li>

<a class="dropdown-item"

href="mesReservationClient.html">

<i class="bi bi-calendar-check"></i>

Mes réservations

</a>

</li>

`

}

<li>

<a class="dropdown-item"

href="profil.html">

<i class="bi bi-person-circle"></i>

Mon profil

</a>

</li>

<li><hr></li>

<li>

<a

class="dropdown-item text-danger"

href="#"

id="logout">

<i class="bi bi-box-arrow-right"></i>

Déconnexion

</a>

</li>

</ul>

</div>

`;

document

.getElementById("logout")

.addEventListener("click",deconnexion);

chargerNotifications();

}


// ==========================
// DECONNEXION
// ==========================

function deconnexion(){

localStorage.removeItem("utilisateur");

window.location.href="index.html";

}
async function chargerNotifications(){

    const utilisateur =
    JSON.parse(localStorage.getItem("utilisateur"));

    if(!utilisateur) return;

    // Badge

    const reponseBadge = await fetch(

        "http://localhost:8080/notifications/recentes/"

        + utilisateur.idUtilisateur

    );

    const nombre = await reponseBadge.json();

    document.getElementById("badgeNotification").textContent = nombre;


    // Liste

    const reponse = await fetch(

        "http://localhost:8080/notifications/"

        + utilisateur.idUtilisateur

    );

    const notifications = await reponse.json();

    const liste = document.getElementById("listeNotifications");

    liste.innerHTML = "";

    if(notifications.length === 0){

        liste.innerHTML =

        "<li class='dropdown-item text-center'>Aucune notification</li>";

        return;

    }

    notifications.forEach(notification =>{

        liste.innerHTML +=`

<li>

<a

class="dropdown-item"

href="notifications.html?idNotification=${notification.idNotification}"

onclick="marquerCommeLue(${notification.idNotification})">

<strong>

${notification.titre}

</strong>

<br>

<small>

${notification.message}

</small>

</a>

</li>

`;

    });

}
async function marquerCommeLue(id){

    await fetch(

        "http://localhost:8080/notifications/" + id,

        {

            method:"PUT"

        }

    );

    chargerNotifications();

}
const page = window.location.pathname.split("/").pop();
element.classList.add("active");

