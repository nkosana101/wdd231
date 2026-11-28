// scripts/discover.js
import { items } from "../data/discover.mjs";

/* ------------------------------------------------------------------
   1. Build the eight cards from the imported data
   Each card gets a grid-area name (c1 … c8) so CSS can place it
   differently at each breakpoint.
------------------------------------------------------------------ */
const grid = document.querySelector("#discover-grid");

function createCard(item, index) {
  const card = document.createElement("article");
  card.className = "card";
  card.style.gridArea = `c${index + 1}`;   // matches grid-template-areas

  const title = document.createElement("h2");
  title.textContent = item.name;

  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.alt;
  img.width = 300;
  img.height = 200;
  img.loading = "lazy";
  img.decoding = "async";
  figure.appendChild(img);

  const address = document.createElement("address");
  address.textContent = item.address;

  const description = document.createElement("p");
  description.textContent = item.description;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "learn-more";
  button.textContent = "Learn more";

  card.append(title, figure, address, description, button);
  return card;
}

const fragment = document.createDocumentFragment();
items.forEach((item, index) => fragment.appendChild(createCard(item, index)));
grid.appendChild(fragment);

/* ------------------------------------------------------------------
   2. Visitor message using localStorage
------------------------------------------------------------------ */
const MESSAGE_KEY = "riverbendDiscoverLastVisit";
const MS_PER_DAY = 1000 * 60 * 60 * 24;

const messageEl = document.querySelector("#visitor-message");
const stored = localStorage.getItem(MESSAGE_KEY);
const now = Date.now();

let message;

if (stored === null) {
  // First visit ever
  message = "Welcome! Let us know if you have any questions.";
} else {
  const lastVisit = Number(stored);
  const days = Math.floor((now - lastVisit) / MS_PER_DAY);

  if (days < 1) {
    message = "Back so soon! Awesome!";
  } else {
    message = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
  }
}

messageEl.textContent = message;
localStorage.setItem(MESSAGE_KEY, now);

/* ------------------------------------------------------------------
   3. Footer year (if your site script does not already handle it)
------------------------------------------------------------------ */
const yearEl = document.querySelector("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();