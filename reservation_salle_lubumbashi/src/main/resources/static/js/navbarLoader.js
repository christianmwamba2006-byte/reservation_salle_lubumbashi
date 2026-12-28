document.addEventListener("DOMContentLoaded", async () => {

    const container =
        document.getElementById("navbar-container");

    if (!container) return;

    if (!document.querySelector('link[href="css/navbar.css"]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "css/navbar.css";
        document.head.appendChild(link);
    }

    const reponse = await fetch("components/navbar.html");

    container.innerHTML = await reponse.text();

    const script = document.createElement("script");

    script.src = "js/navbar.js";

    document.body.appendChild(script);

});