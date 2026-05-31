const loadMenu = () => {
  const content = document.getElementById("content");

  const container = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Our Menu 🍜";

  const dishes = [
    { name: "Dragon's Breath Ramen", desc: "Pork broth so hot it'll test your kung fu." },
    { name: "Panda Belly Udon", desc: "Thick noodles, soft belly pork, crispy shallots." },
    { name: "Iron Fist Dumplings", desc: "Pan-fried pork and ginger. Eight per order." },
    { name: "Noodles of Destiny", desc: "You don't choose the noodle. The noodle chooses you." },
  ];

  container.appendChild(title);

  dishes.forEach((dish) => {
    const item = document.createElement("div");

    const name = document.createElement("h3");
    name.textContent = dish.name;

    const desc = document.createElement("p");
    desc.textContent = dish.desc;

    item.appendChild(name);
    item.appendChild(desc);
    container.appendChild(item);
  });

  content.appendChild(container);
};

export default loadMenu;