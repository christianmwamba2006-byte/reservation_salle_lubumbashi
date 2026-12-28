document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("sidebar-container");
    if (!container) return;

    try {
        // 1. Charger le fichier HTML de la sidebar
        const reponse = await fetch("components/sidebar.html");
        if (!reponse.ok) throw new Error("Impossible de charger la sidebar HTML.");

        container.innerHTML = await reponse.text();

        // 2. Récupérer l'utilisateur connecté
        const utilisateur = JSON.parse(localStorage.getItem("utilisateur"));

        if (utilisateur) {
            // Mettre à jour l'en-tête (Nom & Role Badge)
            majEnTeteSidebar(utilisateur);

            // Appliquer l'affichage selon le rôle
            gererAffichageMenu(utilisateur.role);
        } else {
            // Cas par défaut si aucun utilisateur n'est connecté
            gererAffichageMenu(null);
        }

        // 3. Appliquer la classe 'active' sur le lien de la page actuelle
        highlightActiveLink();

    } catch (erreur) {
        console.error("Erreur SidebarLoader :", erreur);
    }
});

/**
 * Met à jour le nom et le badge de profil dans la sidebar
 */
function majEnTeteSidebar(utilisateur) {
    const nomEl = document.getElementById("nomUtilisateurSidebar");
    const badgeEl = document.getElementById("badgeRoleSidebar");

    if (nomEl) {
        const nomComplet = `${utilisateur.prenom || ''} ${utilisateur.nom || ''}`.trim();
        nomEl.textContent = `Halo, ${nomComplet || 'Utilisateur'}`;
    }

    if (badgeEl && utilisateur.role) {
        badgeEl.textContent = utilisateur.role;
    }
}

/**
 * Gère l'affichage dynamique des blocs de menus par rôle
 */
function gererAffichageMenu(role) {
    // Récupération des conteneurs de groupes
    const menuClient = document.getElementById("menuClient");
    const menuProprietaire = document.getElementById("menuProprietaire");
    const menuAdmin = document.getElementById("menuAdmin");

    // 1. Réinitialisation : Masquer TOUS les menus spécifiques par sécurité (Sécurité par défaut)
    if (menuClient) menuClient.style.display = "none";
    if (menuProprietaire) menuProprietaire.style.display = "none";
    if (menuAdmin) menuAdmin.style.display = "none";

    // 2. Activer uniquement le bloc correspondant au rôle
    switch (role) {
        case "CLIENT":
            if (menuClient) menuClient.style.display = "block";
            break;

        case "PROPRIETAIRE":
            if (menuProprietaire) menuProprietaire.style.display = "block";
            break;

        case "ADMIN":
            if (menuAdmin) menuAdmin.style.display = "block";
            // Si tu souhaites que l'admin voie aussi le menu proprio ou client, décommente ci-dessous :
            // if (menuProprietaire) menuProprietaire.style.display = "block";
            break;

        default:
            console.warn("Rôle inconnu ou non connecté. Seul le menu commun est affiché.");
            break;
    }
}

/**
 * Détecte l'URL de la page courante et applique la classe CSS 'active'
 */
function highlightActiveLink() {
    const pageActuelle = window.location.pathname.split("/").pop();
    const links = document.querySelectorAll(".custom-sidebar .nav-link");

    links.forEach(link => {
        const href = link.getAttribute("href");
        if (href === pageActuelle) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}