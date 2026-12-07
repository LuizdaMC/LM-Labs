const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();


function setupChoiceGroup(groupId, inputId) {
  const group = document.getElementById(groupId);
  const hiddenInput = document.getElementById(inputId);

  group.querySelectorAll(".choice").forEach(button => {
    button.addEventListener("click", () => {
      group.querySelectorAll(".choice").forEach(choice => {
        choice.classList.remove("active");
      });

      button.classList.add("active");
      hiddenInput.value = button.dataset.value;
    });
  });
}

setupChoiceGroup("serviceChoices", "serviceValue");
setupChoiceGroup("budgetChoices", "budgetValue");


document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const selectedService = link.dataset.service;

    const serviceButtons = document.querySelectorAll("#serviceChoices .choice");

    serviceButtons.forEach(button => {
      const isSelected = button.dataset.value === selectedService;
      button.classList.toggle("active", isSelected);
    });

    document.getElementById("serviceValue").value = selectedService;
  });
});


const projectForm = document.getElementById("projectForm");
const formMessage = document.getElementById("formMessage");
const submitButton = projectForm.querySelector('[type="submit"]');

projectForm.addEventListener("submit", async event => {
  event.preventDefault();

  if (!projectForm.reportValidity()) {
    return;
  }

  const formData = new FormData(projectForm);
  formData.set("_subject", `New Project Enquiry - ${formData.get("businessName")}`);
  formData.set("_replyto", formData.get("email"));

  submitButton.disabled = true;
  formMessage.textContent = "Sending your enquiry…";

  try {
    const response = await fetch("https://formsubmit.co/ajax/lmlabs96@gmail.com", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" }
    });
    const result = await response.json();

    if (!response.ok || result.success !== true && result.success !== "true") {
      throw new Error("The enquiry could not be sent.");
    }

    projectForm.reset();
    document.querySelectorAll("#serviceChoices .choice").forEach(button => {
      button.classList.toggle("active", button.dataset.value === "Landing Page");
    });
    document.querySelectorAll("#budgetChoices .choice").forEach(button => {
      button.classList.remove("active");
    });
    document.getElementById("serviceValue").value = "Landing Page";
    document.getElementById("budgetValue").value = "";
    formMessage.textContent = "Thanks! Your enquiry was sent. We'll be in touch soon.";
  } catch (error) {
    formMessage.textContent =
      "We couldn't send your enquiry. Please try again or email lmlabs96@gmail.com directly.";
  } finally {
    submitButton.disabled = false;
  }
});
