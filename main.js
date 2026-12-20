document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const backToTop = document.getElementById("backToTop");
    const loader = document.querySelector(".page-loader");
    const revealElements = document.querySelectorAll(".reveal");
    const skillItems = document.querySelectorAll(".skill-item");
    const contactForm = document.getElementById("contactForm");

    document.body.classList.add("loading");

    window.addEventListener("load", () => {
        window.setTimeout(() => {
            loader.classList.add("hidden");
            document.body.classList.remove("loading");
        }, 350);
    });

    const updateScrollUI = () => {
        const scrolled = window.scrollY > 30;
        navbar.classList.toggle("scrolled", scrolled);
        backToTop.classList.toggle("visible", window.scrollY > 500);
    };

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const progress = entry.target.dataset.progress;
                entry.target.querySelector(".progress-bar").style.width = `${progress}%`;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.35 });

    skillItems.forEach((item) => skillObserver.observe(item));

    document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            const menu = document.getElementById("navbarMenu");
            const collapse = bootstrap.Collapse.getInstance(menu);
            if (collapse && window.innerWidth < 992) {
                collapse.hide();
            }
        });
    });

    const setError = (field, message) => {
        field.classList.toggle("invalid", Boolean(message));
        field.closest(".form-group").querySelector(".error-message").textContent = message;
    };

    const validateField = (field) => {
        const value = field.value.trim();
        let message = "";

        if (!value) {
            message = "Bagian ini wajib diisi.";
        } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            message = "Masukkan format email yang valid.";
        } else if (field.id === "name" && value.length < 2) {
            message = "Nama minimal 2 karakter.";
        } else if (field.id === "message" && value.length < 10) {
            message = "Pesan minimal 10 karakter.";
        }

        setError(field, message);
        return !message;
    };

    contactForm.querySelectorAll("input, textarea").forEach((field) => {
        field.addEventListener("blur", () => validateField(field));
        field.addEventListener("input", () => {
            if (field.classList.contains("invalid")) {
                validateField(field);
            }
        });
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const fields = [...contactForm.querySelectorAll("input, textarea")];
        const isValid = fields.every(validateField);
        const status = contactForm.querySelector(".form-status");

        if (!isValid) {
            status.textContent = "Periksa kembali bidang yang ditandai.";
            return;
        }

        const name = contactForm.elements.name.value.trim();
        const email = contactForm.elements.email.value.trim();
        const message = contactForm.elements.message.value.trim();
        const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
        const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);

        status.textContent = "Membuka aplikasi email...";
        window.location.href = `mailto:yulianuspekei492@gmail.com?subject=${subject}&body=${body}`;
    });

    document.getElementById("currentYear").textContent = new Date().getFullYear();
});
