/* ==========================================================
   01. MOBILE NAVIGATION
   Opens and closes the menu on smaller screens.
   ========================================================== */

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

if (menuButton && navigation) {

  menuButton.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen),
    );

  });

  // Close the mobile menu after selecting a link.

  navigation.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      navigation.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");

    });

  });

}


/* ==========================================================
   02. DARK MODE
   ========================================================== */

const themeButton = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");


// Read the visitor's previous choice.

const savedTheme = localStorage.getItem("homesick-theme");


// Read the device's preferred theme.

const prefersDarkMode = window.matchMedia(
  "(prefers-color-scheme: dark)",
).matches;


// Apply the correct theme.

document.body.classList.toggle(
  "dark-mode",
  savedTheme === "dark" || (!savedTheme && prefersDarkMode),
);


// Update the theme button and icon.

function updateThemeButton() {

  const isDarkMode =
    document.body.classList.contains("dark-mode");

  if (themeIcon) {

    themeIcon.textContent = isDarkMode ? "☀" : "☾";

  }

  if (themeButton) {

    themeButton.setAttribute(
      "aria-label",
      isDarkMode
        ? "Switch to light mode"
        : "Switch to dark mode",
    );

  }

}

updateThemeButton();


// Switch between light and dark mode.

if (themeButton) {

  themeButton.addEventListener("click", () => {

    const isDarkMode =
      document.body.classList.toggle("dark-mode");

    localStorage.setItem(
      "homesick-theme",
      isDarkMode ? "dark" : "light",
    );

    updateThemeButton();

  });

}


/* ==========================================================
   03. PACKAGE SELECTION
   Selects the chosen package automatically in the form.
   ========================================================== */

const packageSelect = document.querySelector("#package-select");
const packageLinks = document.querySelectorAll("[data-package]");

if (packageSelect) {

  packageLinks.forEach((link) => {

    link.addEventListener("click", () => {

      packageSelect.value = link.dataset.package;

    });

  });

}


/* ==========================================================
   04. BOOKING FORM
   Turns the form information into a pre-filled email.
   ========================================================== */

const bookingForm = document.querySelector("#booking-form");
const formStatus = document.querySelector(".form-status");

if (bookingForm) {

  bookingForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const subject = encodeURIComponent(
      `Project enquiry — ${formData.get("package")}`,
    );

    const message = `Hi Homesick Creative,

Name: ${formData.get("name")}
Email: ${formData.get("email")}
Service: ${formData.get("service")}
Package: ${formData.get("package")}

Project details:
${formData.get("details")}`;

    const body = encodeURIComponent(message);

    if (formStatus) {

      formStatus.textContent = "Opening your email app…";

    }

    window.location.href =
      `mailto:hello@homesickcreative.com?subject=${subject}&body=${body}`;

  });

}



/* ==========================================================
   PORTFOLIO SCROLL ANIMATIONS
   ========================================================== */

const portfolioProjects = document.querySelectorAll(
  ".work-grid .project"
);

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const portfolioObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          portfolioObserver.unobserve(entry.target);
        }

      });
    },
    {
      threshold: 0.15
    }
  );

  portfolioProjects.forEach((project) => {
    project.classList.add("reveal-ready");
    portfolioObserver.observe(project);
  });
}
