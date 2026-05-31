const loadContact = () => {
  const content = document.getElementById("content");

  const container = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Find Us 📍";

  const address = document.createElement("p");
  address.textContent = "123 Noodle Lane, Dragon District";

  const hours = document.createElement("p");
  hours.textContent = "Open daily: 11am – 10pm (the panda never sleeps)";

  const email = document.createElement("p");
  email.textContent = "contact@bellyofthedragon.com";

  container.appendChild(title);
  container.appendChild(address);
  container.appendChild(hours);
  container.appendChild(email);
  content.appendChild(container);
};

export default loadContact;