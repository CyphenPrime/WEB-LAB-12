// 1. Set current year in the footer
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();

// 2. Dark Mode toggle button
const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    darkModeBtn.textContent = "Light Mode";
  } else {
    darkModeBtn.textContent = "Dark Mode";
  }
});

// 3. Simple Project Filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Update active button style
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    const selectedCategory = button.getAttribute("data-filter");

    // Show or hide project cards
    projectCards.forEach(function (card) {
      const cardCategory = card.getAttribute("data-category");

      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 4. Simple Contact Form handler
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMessage.style.color = "#dc2626";
    formMessage.textContent = "Please fill out all fields.";
    return;
  }

  formMessage.style.color = "#16a34a";
  formMessage.textContent = "Thanks, " + name + "! Opening your email app...";

  const subject = encodeURIComponent("Portfolio Message from " + name);
  const body = encodeURIComponent(
    "Name: " + name + "\nEmail: " + email + "\n\n" + message
  );
  window.location.href =
    "mailto:sirusman2k6@gmail.com?subject=" + subject + "&body=" + body;

  contactForm.reset();
});
