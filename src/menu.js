const loadMenu = () => {
  const content = document.getElementById("content");

  const container = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Our Menu 🍜";

  const dishes = [
    { name: "Dragon's Breath Ramen", desc: "Pork broth so hot it'll test your kung fu.", price: "$14.99" },
    { name: "Panda Belly Udon", desc: "Thick noodles, soft belly pork, crispy shallots.", price: "$13.99" },
    { name: "Iron Fist Dumplings", desc: "Pan-fried pork and ginger. Eight per order.", price: "$9.99" },
    { name: "Noodles of Destiny", desc: "You don't choose the noodle. The noodle chooses you.", price: "$12.99" },
  ];

  container.appendChild(title);

  dishes.forEach((dish) => {
    const item = document.createElement("div");
    item.classList.add("menu-item");

    const namePrice = document.createElement("div");
    namePrice.classList.add("menu-name-price");

    const name = document.createElement("h3");
    name.textContent = dish.name;

    const price = document.createElement("span");
    price.textContent = dish.price;
    price.classList.add("menu-price");

    const desc = document.createElement("p");
    desc.textContent = dish.desc;

    namePrice.appendChild(name);
    namePrice.appendChild(price);
    item.appendChild(namePrice);
    item.appendChild(desc);
    container.appendChild(item);
  });

  content.appendChild(container);
};

export default loadMenu;