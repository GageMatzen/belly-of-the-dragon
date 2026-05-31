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

  const formTitle = document.createElement("h3");
  formTitle.textContent = "Send Us a Message";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Your name";
  nameInput.id = "contact-name";

  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.placeholder = "Your email";
  emailInput.id = "contact-email";

  const messageInput = document.createElement("textarea");
  messageInput.placeholder = "Your message";
  messageInput.id = "contact-message";

  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Send Message";

  const successMsg = document.createElement("p");
  successMsg.id = "success-msg";
  successMsg.textContent = "Message sent! The panda will be in touch. 🐼";

  submitBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
      successMsg.textContent = "Please fill out all fields first!";
      successMsg.style.color = "#e05c5c";
      successMsg.style.display = "block";
      return;
    }

    successMsg.textContent = "Message sent! The panda will be in touch. 🐼";
    successMsg.style.color = "#c8860a";
    successMsg.style.display = "block";
    nameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";
  });

  container.appendChild(title);
  container.appendChild(address);
  container.appendChild(hours);
  container.appendChild(email);
  container.appendChild(formTitle);
  container.appendChild(nameInput);
  container.appendChild(emailInput);
  container.appendChild(messageInput);
  container.appendChild(submitBtn);
  container.appendChild(successMsg);
  content.appendChild(container);
};

export default loadContact;