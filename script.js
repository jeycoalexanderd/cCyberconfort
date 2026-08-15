/* =========================================
   CYBERCONFORT
   JAVASCRIPT PRINCIPAL
========================================= */


/* ===== MENÚ MÓVIL ===== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");


menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


/* Cerrar menú al seleccionar una sección */

const links = document.querySelectorAll(".nav-links a");


links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* ===== AÑO AUTOMÁTICO ===== */

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


/* ===== FORMULARIO ===== */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();


    if (!name || !email || !message) {

        formMessage.textContent =
            "Por favor, completa todos los campos.";

        return;

    }


    formMessage.textContent =
        "Solicitud preparada correctamente.";


    /*
        IMPORTANTE:

        GitHub Pages no procesa formularios
        por sí solo.

        Más adelante podemos conectar este
        formulario con:

        - Formspree
        - EmailJS
        - Google Forms
        - Un backend propio
        - WhatsApp
    */


    contactForm.reset();

});