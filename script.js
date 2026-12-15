
/* =========================================
   GEHLEE DANGCA - PORTFOLIO JAVASCRIPT
========================================= */

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // CLOSE MENU AFTER CLICKING A LINK

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =========================================
   IMAGE SLIDER
========================================= */

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const slider = document.querySelector(".slider");

let currentSlide = 0;
let autoSlide = null;
let isHovering = false;


// CREATE DOTS

if (slides.length > 0 && dotsContainer) {

    dotsContainer.innerHTML = "";

    slides.forEach((slide, index) => {

        const dot = document.createElement("button");

        dot.classList.add("dot");

        dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

        dot.addEventListener("click", () => {

            showSlide(index);

            restartAutoSlide();

        });

        dotsContainer.appendChild(dot);

    });

}


// GET ALL DOTS

const dots = document.querySelectorAll(".dot");


// DISPLAY SLIDE

function showSlide(index) {

    if (slides.length === 0) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {

        slide.classList.toggle("active", i === currentSlide);

    });

    dots.forEach((dot, i) => {

        dot.classList.toggle("active", i === currentSlide);

    });

}


// NEXT IMAGE

function nextSlide() {

    showSlide(currentSlide + 1);

}


// PREVIOUS IMAGE

function previousSlide() {

    showSlide(currentSlide - 1);

}


// NEXT BUTTON

if (nextBtn) {

    nextBtn.addEventListener("click", () => {

        nextSlide();

        restartAutoSlide();

    });

}


// PREVIOUS BUTTON

if (prevBtn) {

    prevBtn.addEventListener("click", () => {

        previousSlide();

        restartAutoSlide();

    });

}


/* =========================================
   AUTOMATIC SLIDER
========================================= */

function startAutoSlide() {

    stopAutoSlide();

    if (slides.length <= 1 || isHovering) return;

    autoSlide = setInterval(() => {

        nextSlide();

    }, 4500);

}


function stopAutoSlide() {

    if (autoSlide !== null) {

        clearInterval(autoSlide);

        autoSlide = null;

    }

}


function restartAutoSlide() {

    stopAutoSlide();

    startAutoSlide();

}


/* =========================================
   PAUSE ON HOVER
========================================= */

if (slider) {

    slider.addEventListener("mouseenter", () => {

        isHovering = true;

        stopAutoSlide();

    });

    slider.addEventListener("mouseleave", () => {

        isHovering = false;

        startAutoSlide();

    });

}


/* =========================================
   INITIALIZE SLIDER
========================================= */

if (slides.length > 0) {

    showSlide(0);

    startAutoSlide();

}


/* =========================================
   KEYBOARD SLIDER CONTROLS
========================================= */

document.addEventListener("keydown", event => {

    // Do not interfere with text inputs.

    if (
        event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA"
    ) {
        return;
    }

    if (event.key === "ArrowRight") {

        nextSlide();

        restartAutoSlide();

    }

    if (event.key === "ArrowLeft") {

        previousSlide();

        restartAutoSlide();

    }

});
