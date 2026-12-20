// SkillSetu: JavaScript, arrays, functions, DOM events and Axios REST requests.

const API_URL = "http://localhost:3000/skills";

const skillsBoard = document.getElementById("skills-board");
const emptyMessage = document.getElementById("empty-message");
const skillForm = document.getElementById("skill-form");
const formMessage = document.getElementById("form-message");
const filterButtons = document.querySelectorAll(".filter-button");

let skills = [];
let selectedCategory = "All";

// Load skill listings from JSON Server when the page opens.
async function loadSkills() {
  skillsBoard.innerHTML = '<p class="loading-message">Loading skill listings...</p>';

  try {
    const response = await axios.get(API_URL);
    skills = response.data;
    displaySkills(skills);
  } catch (error) {
    skillsBoard.innerHTML = "";
    showFormMessage("Unable to load skill listings. Start JSON Server and refresh this page.", "error");
  }
}

// Create and display skill cards using a loop and DOM elements.
function displaySkills(skillList) {
  skillsBoard.innerHTML = "";
  emptyMessage.classList.add("d-none");

  if (skillList.length === 0) {
    emptyMessage.classList.remove("d-none");
    return;
  }

  skillList.forEach(function (skill) {
    const column = document.createElement("div");
    column.className = "col-sm-6 col-lg-4 skill-card-column";

    const card = document.createElement("article");
    card.className = "skill-card";

    const category = document.createElement("span");
    category.className = "skill-category";
    category.textContent = skill.category;

    const name = document.createElement("h3");
    name.textContent = skill.fullName;

    const description = document.createElement("p");
    description.className = "skill-description";
    description.textContent = skill.description;

    const availability = document.createElement("p");
    availability.className = "skill-detail";
    availability.innerHTML = "<strong>Available:</strong> ";
    availability.appendChild(document.createTextNode(skill.availability));

    const location = document.createElement("p");
    location.className = "skill-detail";
    location.innerHTML = "<strong>Location:</strong> ";
    location.appendChild(document.createTextNode(skill.location));

    const contact = document.createElement("p");
    contact.className = "skill-detail";
    contact.innerHTML = "<strong>Contact:</strong> ";
    contact.appendChild(document.createTextNode(skill.contact));

    card.append(category, name, description, availability, location, contact);
    column.appendChild(card);
    skillsBoard.appendChild(column);
  });
}

// Filter the skill array by category using filter().
function filterSkills(category) {
  selectedCategory = category;

  const filteredSkills = category === "All"
    ? skills
    : skills.filter(function (skill) {
        return skill.category === category;
      });

  displaySkills(filteredSkills);
}

// Add click events to category filter buttons.
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");
    filterSkills(button.dataset.category);
  });
});

// Show a success or error message to the user.
function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = "form-message " + type;
  formMessage.classList.remove("d-none");
}

// Validate and submit a new skill using a POST request.
skillForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Full name must contain only English letters and spaces.
  const fullName = document.getElementById("fullName").value.trim();

  if (!/^[A-Za-z ]+$/.test(fullName)) {
    showFormMessage("Please enter a valid name using only letters and spaces.", "error");
    document.getElementById("fullName").focus();
    return;
  }

  if (!skillForm.checkValidity()) {
    skillForm.reportValidity();
    return;
  }

  const contactNumber = document.getElementById("contact").value.trim();

  if (!/^[0-9]{10}$/.test(contactNumber)) {
    showFormMessage("Please enter a valid 10-digit contact number.", "error");
    return;
  }

  const newSkill = {
    fullName: document.getElementById("fullName").value.trim(),
    category: document.getElementById("category").value,
    description: document.getElementById("description").value.trim(),
    availability: document.getElementById("availability").value.trim(),
    location: document.getElementById("location").value.trim(),
    contact: contactNumber
  };

  const submitButton = document.getElementById("submit-button");
  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";

  try {
    await axios.post(API_URL, newSkill);
    skillForm.reset();
    showFormMessage("Your skill has been listed!", "success");

    // Fetch the updated listings and show the newly added skill.
    await loadSkills();

    filterButtons.forEach(function (button) {
      button.classList.remove("active");
    });
    document.querySelector('[data-category="All"]').classList.add("active");
    filterSkills("All");
  } catch (error) {
    showFormMessage("Your skill could not be submitted. Please check that JSON Server is running.", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Submit Your Skill";
  }
});

// Fetch saved skill listings when the page loads.
loadSkills();
