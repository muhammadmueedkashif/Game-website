// ==============================
// Sticky Navbar
// ==============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 50) {
        header.style.background = "rgba(0,0,0,0.9)";
        header.style.boxShadow = "0 0 20px rgba(255,45,85,.3)";
    } else {
        header.style.background = "rgba(0,0,0,.6)";
        header.style.boxShadow = "none";
    }

});


// ==============================
// Smooth Scroll (Only # Links)
// ==============================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function (e) {

        const href = this.getAttribute("href");

        // Sirf #about, #contact waghera ke liye
        if (href && href.startsWith("#") && href.length > 1) {

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        }

        // index.html aur gamming.html normal open honge

    });

});


// ==============================
// Hero Typing Animation
// ==============================

const heroTitle = document.querySelector(".hero h1");

if (heroTitle) {

    const texts = [
        "LEVEL UP YOUR GAMING EXPERIENCE",
        "JOIN THE MK GAMING COMMUNITY",
        "PLAY • WIN • DOMINATE"
    ];

    let textIndex = 0;
    let letterIndex = 0;

    function typing() {

        const current = texts[textIndex];

        heroTitle.textContent = current.substring(0, letterIndex);

        letterIndex++;

        if (letterIndex <= current.length) {

            setTimeout(typing, 80);

        } else {

            setTimeout(() => {

                letterIndex = 0;
                textIndex++;

                if (textIndex >= texts.length) {
                    textIndex = 0;
                }

                typing();

            }, 1800);

        }

    }

    typing();

}


// ==============================
// Card Animation
// ==============================

const cards = document.querySelectorAll(".card");

if (cards.length > 0) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    });

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(60px)";
        card.style.transition = "0.7s";

        observer.observe(card);

    });

}


// ==============================
// Button Glow
// ==============================

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.boxShadow = "0 0 25px #ff2d55";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.boxShadow = "none";

    });

});