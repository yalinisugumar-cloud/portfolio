/* ==========================================
   CUSTOM GLOWING CURSOR
========================================== */

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;


/* Mouse position */

document.addEventListener("mousemove", function (e) {

    mouseX = e.clientX;
    mouseY = e.clientY;

    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";

});


/* Smooth ring movement */

function animateCursor() {

    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    cursorRing.style.left = ringX + "px";
    cursorRing.style.top = ringY + "px";

    requestAnimationFrame(animateCursor);
}

animateCursor();


/* Hover effect */

const interactiveElements = document.querySelectorAll(
    "a, button, .btn, .btn-outline, .project-card, .skill-box"
);

interactiveElements.forEach(function (element) {

    element.addEventListener("mouseenter", function () {
        cursorRing.classList.add("hover");
    });

    element.addEventListener("mouseleave", function () {
        cursorRing.classList.remove("hover");
    });

});