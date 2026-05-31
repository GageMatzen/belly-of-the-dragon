import "./styles.css";
import loadHome from "./home";
import loadMenu from "./menu";
import loadContact from "./contact";


const clearContent = () => {
  const content = document.getElementById("content");
  content.innerHTML = "";
};

const btnHome = document.getElementById("btn-home");
const btnMenu = document.getElementById("btn-menu");
const btnContact = document.getElementById("btn-contact");


const setActiveButton = (activeBtn) => {
  [btnHome, btnMenu, btnContact, ].forEach((btn) => btn.classList.remove("active"));
  activeBtn.classList.add("active");
};

btnHome.addEventListener("click", () => {
  clearContent();
  loadHome();
  setActiveButton(btnHome);
});

btnMenu.addEventListener("click", () => {
  clearContent();
  loadMenu();
  setActiveButton(btnMenu);
});

btnContact.addEventListener("click", () => {
  clearContent();
  loadContact();
  setActiveButton(btnContact);
});



setActiveButton(btnHome);
loadHome();