document.addEventListener("DOMContentLoaded", function () {

    /* ================= YEAR ================= */

    document.getElementById("year").textContent =
        new Date().getFullYear();


    /* ================= THEME ================= */

    const themeToggle = document.getElementById("themeToggle");

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        const icon = themeToggle.querySelector("i");

        if (document.body.classList.contains("light-mode")) {

            icon.classList.remove("bi-moon-fill");
            icon.classList.add("bi-sun-fill");

            localStorage.setItem("portfolioTheme", "light");

        } else {

            icon.classList.remove("bi-sun-fill");
            icon.classList.add("bi-moon-fill");

            localStorage.setItem("portfolioTheme", "dark");
        }

    });


    /* Restore theme */

    const savedTheme = localStorage.getItem("portfolioTheme");

    if (savedTheme === "light") {

        document.body.classList.add("light-mode");

        const icon = themeToggle.querySelector("i");

        icon.classList.remove("bi-moon-fill");
        icon.classList.add("bi-sun-fill");

    }


    /* ================= NAVBAR ACTIVE LINK ================= */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", function () {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });

    });


    /* ================= SCROLL TOP ================= */

    const scrollTop = document.getElementById("scrollTop");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {
            scrollTop.style.display = "flex";
            scrollTop.style.alignItems = "center";
            scrollTop.style.justifyContent = "center";
        } else {
            scrollTop.style.display = "none";
        }

    });


    scrollTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* ================= CONTACT FORM ================= */

    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value.trim();

        const message =
            document.getElementById("message").value.trim();


        if (!name || !email || !subject || !message) {

            alert("Please fill in all fields.");

            return;
        }


        /*
         * Replace this email address with your real email.
         */

        const myEmail = "dillidon876@gmail.com";

        const mailSubject =
            encodeURIComponent(subject);

        const mailBody =
            encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );


        window.location.href =
            `mailto:${myEmail}?subject=${mailSubject}&body=${mailBody}`;

    });


    /* ================= CLOSE MOBILE MENU ================= */

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            const navbar =
                document.getElementById("navbarNav");

            if (navbar.classList.contains("show")) {

                const bsCollapse =
                    bootstrap.Collapse.getInstance(navbar);

                if (bsCollapse) {
                    bsCollapse.hide();
                }

            }

        });

    });

});