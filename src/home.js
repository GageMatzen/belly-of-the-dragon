import pandaImage from "../imgs/pandaEating.jpg";
import loadBooking from "./booking";

const loadHome = () => {
  const content = document.getElementById("content");

  const container = document.createElement("div");

  const hero = document.createElement("h2");
  hero.textContent = "Welcome to Belly of the Dragon 🐼";

  const tagline = document.createElement("p");
  tagline.textContent =
    "Hand-pulled noodles. Iron-fist flavors. A panda with absolutely no self-control.";

  const description = document.createElement("p");
  description.textContent =
    "Nestled in the heart of the city, Belly of the Dragon has been serving legendary noodle dishes since Master Panda first discovered that kung fu and carbs go hand in hand. Come hungry. Leave waddling.";

  const img = document.createElement("img");
  img.src = pandaImage;
  img.alt = "A very happy panda eating noodles";
  img.id = "panda-img";

  container.appendChild(hero);
  container.appendChild(img);
  container.appendChild(tagline);
  container.appendChild(description);
  content.appendChild(container);

  loadBooking();
};

export default loadHome;