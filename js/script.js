
// GLAD MEDIA - MENU DE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", function () {
        navbar.classList.toggle("show");

        const menuIsOpen = navbar.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", menuIsOpen);
        menuToggle.setAttribute(
            "aria-label",
            menuIsOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

        menuToggle.textContent = menuIsOpen ? "×" : "☰";
    });

    // Fermer le menu après avoir cliqué sur un lien
    navbar.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navbar.classList.remove("show");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");
        });
    });
}


// FORMULAIRE DE CONTACT GLAD MEDIA

const contactForm = document.getElementById("gladContactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const nom = document.getElementById("nom").value;
        const email = document.getElementById("email").value;
        const telephone = document.getElementById("telephone").value;
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value;

        const texte = `
Bonjour Glad Media !

Nom : ${nom}
E-mail : ${email}
Téléphone : ${telephone}
Service souhaité : ${service}

Message :
${message}
        `;

        const numero = "237679640424";

        const lien = "https://wa.me/" + numero +
                     "?text=" + encodeURIComponent(texte);

        window.open(lien, "_blank");
    });
}
