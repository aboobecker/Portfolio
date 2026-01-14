document.addEventListener("DOMContentLoaded", function () {

    // Spinner
    const spinner = document.getElementById("spinner");
    if (spinner) {
        setTimeout(() => spinner.classList.remove("show"), 100);
    }

    // WOW animation
    if (typeof WOW !== "undefined") {
        new WOW().init();
    }

    // Back to top
    const backToTop = document.querySelector(".back-to-top");
    window.addEventListener("scroll", () => {
        if (backToTop) {
            backToTop.style.display = window.scrollY > 300 ? "block" : "none";
        }
    });

    // ---------- CONTACT FORM (SAFE) ----------
    const form = document.getElementById("contactForm");
    if (!form) return; // 👈 prevents error on index.html

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = nameValue("name");
        const email = nameValue("email");
        const subject = nameValue("subject");
        const message = nameValue("message");

        clearErrors();
        if (!validate(name, email, subject, message)) return;

        const btn = form.querySelector("button");
        btn.disabled = true;
        btn.textContent = "Sending...";

        emailjs.sendForm("service_de6o6zp", "template_re3walu", form)
            .then(() => {
                alert("Message sent successfully ✅");
                form.reset();
            })
            .catch(() => {
                alert("Failed to send message ❌");
            })
            .finally(() => {
                btn.disabled = false;
                btn.textContent = "Send Message";
            });
    });
});

/* Helpers */
function nameValue(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : "";
}

function clearErrors() {
    document.querySelectorAll(".text-danger").forEach(e => e.textContent = "");
}

function validate(name, email, subject, message) {
    let valid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) show("nameError", "Name required"), valid = false;
    if (!email || !emailRegex.test(email)) show("emailError", "Valid email required"), valid = false;
    if (!subject) show("subjectError", "Subject required"), valid = false;
    if (!message) show("messageError", "Message required"), valid = false;

    return valid;
}

function show(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
}
