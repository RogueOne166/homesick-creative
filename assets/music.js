/* ==========================================================
   HOMESICK CREATIVE — MUSIC
   ========================================================== */


/* ==========================================================
   01. DJ MIXES

   Add your SoundCloud or YouTube links in the "url" field.
   You can add as many mixes as you want.
   ========================================================== */

const mixes = [
  {
    title: "Island Frequencies",
    artist: "HMSK CREATIVE",
    genre: "Afro Moombahton",
    url: "https://youtu.be/v1zAdT0dzIA?si=Znee4wS1aKa933ra",
  },

  {
    title: "Soleil Apres Minuit",
    artist: "ERWN",
    genre: "AfroxShatta",
    url: "https://youtu.be/nG8o1tJQCyk?si=6QbgQXdYRslODmnr",
  },

  {
    title: "Late Night Studio",
    artist: "HMSK MRU",
    genre: "Dancehall , Shatta, Bouyon",
    url: "https://youtu.be/Ody1qnDaU6Q?si=eXKHh3fkKq7dGPbA",
  },
];


/* ==========================================================
   02. DISPLAY THE MIXES
   ========================================================== */

function displayMixes() {

  const mixList = document.querySelector("#music-mixes");

  // Stop if the music container does not exist.
  if (!mixList) {
    return;
  }

  // Clear the container before displaying the mixes.
  mixList.replaceChildren();

  mixes.forEach((mix, index) => {

    // Create the main mix container.
    const row = document.createElement("article");
    row.className = "music-mix";


    // Mix number: 01, 02, 03...
    const number = document.createElement("span");
    number.textContent = String(index + 1).padStart(2, "0");


    // Mix information.
    const copy = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = mix.title;

    const details = document.createElement("p");
    details.textContent = `${mix.artist} / ${mix.genre}`;

    copy.append(title, details);


    // SoundCloud or YouTube link.
    let link;

    if (mix.url.trim() !== "") {

      link = document.createElement("a");

      link.href = mix.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "text-link";
      link.textContent = "Listen ↗";

    } else {

      link = document.createElement("span");

      link.className = "music-mix-status";
      link.textContent = "Coming soon";

    }


    // Add everything to the page.
    row.append(number, copy, link);
    mixList.appendChild(row);

  });

}


/* ==========================================================
   03. INITIALISATION
   ========================================================== */

if (document.readyState === "loading") {

  document.addEventListener("DOMContentLoaded", displayMixes);

} else {

  displayMixes();

}


/* ======================================================
   PRESS KIT SCROLL ANIMATION
   ====================================================== */

const presskit = document.querySelector(".music-presskit");

if (
  presskit &&
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  presskit.classList.add("reveal-pending");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  observer.observe(presskit);
}
