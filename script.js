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


/* ===== CERRAR MENÚ AL SELECCIONAR ===== */

const links = document.querySelectorAll(".nav-links a");


links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* ===== AÑO AUTOMÁTICO ===== */

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();
