const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");
const pageLinks = document.querySelectorAll("[data-page]");
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");
const gameTabs = document.querySelectorAll(".game-tab");
const gameCategories = document.querySelectorAll(".game-category");

const validPages = [
    "home",
    "games",
    "game-mining",
    "devlogs",
    "about",
    "contact"
];

function showPage(pageId) {

    if (!validPages.includes(pageId)) {
        pageId = "home";
    }

    pages.forEach(function(page) {

        if (page.id === pageId) {
            page.classList.add("active");
        } else {
            page.classList.remove("active");
        }

    });

    navLinks.forEach(function(link) {

        let linkPage = link.getAttribute("data-page");

        let activePage = pageId;

        if (pageId === "game-mining") {
            activePage = "games";
        }

        if (linkPage === activePage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }

    });

    navigation.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    const titles = {
        home: "Home",
        games: "Games",
        "game-mining": "Mining Simulator",
        devlogs: "Devlogs",
        about: "About",
        contact: "Contact"
    };

    document.title = "Chemical Games | " + titles[pageId];

}

pageLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const pageId = link.getAttribute("data-page");

        if (!validPages.includes(pageId)) {
            return;
        }

        event.preventDefault();

        if (window.location.hash === "#" + pageId) {
            showPage(pageId);
        } else {
            window.location.hash = pageId;
        }

    });

});

function loadPageFromHash() {

    let pageId = window.location.hash.substring(1);

    if (!validPages.includes(pageId)) {
        pageId = "home";
    }

    showPage(pageId);

}

window.addEventListener("hashchange", loadPageFromHash);

menuToggle.addEventListener("click", function() {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

gameTabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        const selectedTab = tab.getAttribute("data-tab");

        gameTabs.forEach(function(otherTab) {

            otherTab.classList.remove("active");

        });

        gameCategories.forEach(function(category) {

            category.classList.remove("active");

        });

        tab.classList.add("active");

        const selectedCategory = document.getElementById(selectedTab);

        if (selectedCategory) {
            selectedCategory.classList.add("active");
        }

    });

});

document.getElementById("footer-year").textContent =
    new Date().getFullYear();

loadPageFromHash();
