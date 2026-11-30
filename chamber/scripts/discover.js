
import { attractions } from "../data/discover.mjs";

// Generate the eight attraction cards
const discoverGrid = document.querySelector("#discover-grid");

function displayAttractions() {
    attractions.forEach((place, index) => {
        const card = document.createElement("article");

        card.classList.add("card", `c${index + 1}`);

        const heading = document.createElement("h2");
        heading.textContent = place.name;

        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = place.image;
        image.alt = `Photo of ${place.name} in Benoni`;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";

        figure.appendChild(image);

        const address = document.createElement("address");
        address.textContent = place.address;

        const description = document.createElement("p");
        description.textContent = place.description;

        const moreInfo = document.createElement("p");
        moreInfo.classList.add("more-info");
        moreInfo.textContent = place.moreInfo;
        moreInfo.hidden = true;

        const button = document.createElement("button");
        button.textContent = "Learn More";
        button.classList.add("learn-more");
        button.type = "button";
        button.setAttribute("aria-expanded", "false");

        button.addEventListener("click", () => {
            const expanded = button.getAttribute("aria-expanded") === "true";

            button.setAttribute("aria-expanded", String(!expanded));
            moreInfo.hidden = expanded;
            button.textContent = expanded ? "Learn More" : "Show Less";
        });

        card.append(
            heading,
            figure,
            address,
            description,
            moreInfo,
            button
        );

        discoverGrid.appendChild(card);
    });
}

displayAttractions();

// Visitor tracking using localStorage
function displayVisitMessage() {
    const message = document.querySelector("#visitor-message");
    const storageKey = "benoniDiscoverLastVisit";

    const currentVisit = Date.now();
    const previousVisit = localStorage.getItem(storageKey);

    if (!previousVisit || !Number.isFinite(Number(previousVisit))) {
        message.textContent =
            "Welcome! Let us know if you have any questions.";
    } else {
        const difference = currentVisit - Number(previousVisit);
        const oneDay = 24 * 60 * 60 * 1000;

        if (difference < oneDay) {
            message.textContent = "Back so soon! Awesome!";
        } else {
            const days = Math.floor(difference / oneDay);
            const dayWord = days === 1 ? "day" : "days";

            message.textContent =
                `You last visited ${days} ${dayWord} ago.`;
        }
    }

    localStorage.setItem(storageKey, currentVisit);
}

displayVisitMessage();

// Update footer year
document.querySelector("#year").textContent =
    new Date().getFullYear();
