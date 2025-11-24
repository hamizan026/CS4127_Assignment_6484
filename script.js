/* -------------------------------------------------------
        MOBILE NAVIGATION MENU (SLIDE DOWN EFFECT)
   ------------------------------------------------------- */

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle) {
    navToggle.addEventListener("click", () => {
        if (navMenu.style.display === "flex") {
            navMenu.style.display = "none";
        } else {
            navMenu.style.display = "flex";
            navMenu.classList.add("fade-in");
        }
    });
}

/* --------------------------------------------
        ACCORDION (SMOOTH HEIGHT ANIMATION)
   -------------------------------------------- */

const accordions = document.querySelectorAll(".accordion-btn");

accordions.forEach(btn => {
    btn.addEventListener("click", () => {
        const panel = btn.nextElementSibling;

        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }
    });
});

/* ----------------------------------------------------
        SIMULTANEOUS EQUATION SOLVER
   ---------------------------------------------------- */

const solverForm = document.getElementById("solverForm");

if (solverForm) {
    solverForm.addEventListener("submit", (e) => {
        e.preventDefault();

        let a1 = parseFloat(document.getElementById("a1").value);
        let b1 = parseFloat(document.getElementById("b1").value);
        let c1 = parseFloat(document.getElementById("c1").value);

        let a2 = parseFloat(document.getElementById("a2").value);
        let b2 = parseFloat(document.getElementById("b2").value);
        let c2 = parseFloat(document.getElementById("c2").value);

        const output = document.getElementById("solutionOutput");

        // Validation
        if ([a1, b1, c1, a2, b2, c2].some(n => isNaN(n))) {
            output.textContent = "⚠ Please enter valid numbers for all fields.";
            output.style.color = "red";
            return;
        }

        const det = a1 * b2 - a2 * b1;

        if (det === 0) {
            output.textContent = "❌ No unique solution (equations are parallel or identical).";
            output.style.color = "red";
        } else {
            const x = (c1 * b2 - c2 * b1) / det;
            const y = (a1 * c2 - a2 * c1) / det;

            output.style.color = "green";
            output.textContent = `✔ Solution: x = ${x.toFixed(3)}, y = ${y.toFixed(3)}`;
        }
    });
}

/* --------------------------
    Sidebar overlay toggle
   -------------------------- */
const toggleBtn = document.querySelector('.nav-toggle');
const navbar = document.querySelector('.navbar');

if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        navbar.classList.toggle('active');
    });
}

/* -----------------------------------
        allows automatic opening
   ----------------------------------- */

const githubButton = document.getElementById("githubButton");

if (githubButton) {
    githubButton.addEventListener("click", () => {
        window.open("https://github.com/YOUR_USERNAME", "_blank");
    });
}

