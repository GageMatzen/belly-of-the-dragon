const loadBooking = () => {
  const content = document.getElementById("content");

  const container = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Book a Table 🥢";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Your name";
  nameInput.id = "booking-name";

  const dateInput = document.createElement("input");
  dateInput.type = "date";
  dateInput.id = "booking-date";

  const timeInput = document.createElement("input");
  timeInput.type = "time";
  timeInput.id = "booking-time";
  timeInput.min = "11:00";
  timeInput.max = "22:00";

  const guestsLabel = document.createElement("label");
  guestsLabel.textContent = "Number of guests";
  guestsLabel.htmlFor = "booking-guests";

  const guestsInput = document.createElement("input");
  guestsInput.type = "number";
  guestsInput.id = "booking-guests";
  guestsInput.min = "1";
  guestsInput.max = "20";
  guestsInput.placeholder = "Number of guests";

  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Reserve My Table";

  const successMsg = document.createElement("p");
  successMsg.id = "booking-success";

  submitBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;
    const guests = guestsInput.value;

    if (!name || !date || !time || !guests) {
      successMsg.textContent = "Please fill out all fields!";
      successMsg.style.color = "#e05c5c";
      successMsg.style.display = "block";
      return;
    }

    successMsg.textContent = `Table reserved for ${name} — ${guests} guest(s) on ${date} at ${time}. See you soon! 🐼`;
    successMsg.style.color = "#c8860a";
    successMsg.style.display = "block";
    nameInput.value = "";
    dateInput.value = "";
    timeInput.value = "";
    guestsInput.value = "";
  });

  container.appendChild(title);
  container.appendChild(nameInput);
  container.appendChild(dateInput);
  container.appendChild(timeInput);
  container.appendChild(guestsLabel);
  container.appendChild(guestsInput);
  container.appendChild(submitBtn);
  container.appendChild(successMsg);
  content.appendChild(container);
};

export default loadBooking;