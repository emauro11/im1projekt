/* LIGHT- UND DARK-MODE */

// Wählt die benötigten HTML-Elemente aus.
const themeToggle = document.querySelector("#theme-toggle");
const html = document.querySelector("html");
const themeIcon = document.querySelector("#theme-toggle img");

// Funktion zum Einstellen des Farbschemas.
function setTheme(theme) {

    if (theme === "dark") {

        // Aktiviert den Dark-Mode.
        html.setAttribute("data-theme", "dark");

        // Ändert das Icon, falls es vorhanden ist.
        if (themeIcon) {
            themeIcon.src = "img/svg/darkmode/sonne-d.svg";
            themeIcon.alt = "Sonne";
        }

    } else {

        // Aktiviert den Light-Mode.
        html.removeAttribute("data-theme");

        // Ändert das Icon, falls es vorhanden ist.
        if (themeIcon) {
            themeIcon.src = "img/svg/lightmode/mond-l.svg";
            themeIcon.alt = "Mond";
        }

    }

    // Speichert das gewählte Farbschema im Browser.
    localStorage.setItem("theme", theme);

}

// Lädt das gespeicherte Farbschema beim Seitenaufruf.
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    setTheme("dark");
}

// Prüft, ob der Button auf der Seite vorhanden ist.
if (themeToggle) {

    // Wechselt das Farbschema beim Klick auf den Button.
    themeToggle.addEventListener("click", function() {

        if (html.getAttribute("data-theme") === "dark") {
            setTheme("light");
        } else {
            setTheme("dark");
        }

    });

    /* MOBILE NAVIGATION */

// Wählt den Menü-Button und die Navigation aus.
    const menuToggle = document.querySelector("#menu-toggle");
    const navigation = document.querySelector("header nav");

// Prüft, ob die Elemente auf der Seite vorhanden sind.
    if (menuToggle && navigation) {

        // Öffnet und schliesst das Menü beim Klick.
        menuToggle.addEventListener("click", function() {

            navigation.classList.toggle("open");

            // Aktualisiert den Zustand des Menü-Buttons.
            if (navigation.classList.contains("open")) {
                menuToggle.setAttribute("aria-expanded", "true");
                menuToggle.setAttribute("aria-label", "Menü schliessen");
            } else {
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Menü öffnen");
            }

        });

    }

}