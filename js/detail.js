// ========================================
// Project Atlas - Detail Page JavaScript
// CCT360 Project 2
// ========================================


// ========================================
// 1. Dark Mode Toggle
// ========================================

const themeBtn = document.querySelector("#themeBtn");

// Switch between light and dark mode
if (themeBtn) {

  themeBtn.addEventListener("click", () => {

    const root = document.documentElement;

    const goDark =
      root.getAttribute("data-bs-theme") !== "dark";

    root.setAttribute(
      "data-bs-theme",
      goDark ? "dark" : "light"
    );

    themeBtn.textContent =
      goDark ? "Light mode" : "Dark mode";

    themeBtn.setAttribute("aria-pressed", String(goDark));

  });

}


// ========================================
// 2. Dynamic Project Detail Page
// ========================================

// Find the selected project using its URL ID
function getSelectedProject() {

  const urlParams = new URLSearchParams(window.location.search);

  // Use Project 0 when no ID is provided
  const projectId = Number(urlParams.get("id") ?? 0);

  return projects.find(project => project.id === projectId);

}


// Display the selected project's information
function renderProjectDetails() {

  const detailTitle = document.querySelector("#detailTitle");

  // Only run on detail.html
  if (!detailTitle) {
    return;
  }

  const project = getSelectedProject();

  // Handle missing or invalid project IDs
  if (!project) {

    detailTitle.textContent = "Project Not Found";

    const description =
      document.querySelector("#detailDescription");

    description.textContent =
      "The requested project could not be found. Please return to the project catalogue.";

    document.querySelector("#detailImage").hidden = true;

    return;
  }


  // Project introduction
  detailTitle.textContent = project.title;

  document.querySelector("#detailCategory").textContent =
    project.category;

  document.querySelector("#detailDescription").textContent =
    project.description;


  // Project image
  const detailImage = document.querySelector("#detailImage");

  detailImage.src = project.image;
  detailImage.alt = project.title;


  // Project overview
  document.querySelector("#detailOverview").textContent =
    project.overview || project.description;


  // Project tools
  const toolsList = document.querySelector("#detailTools");

  toolsList.replaceChildren();

  project.tools.forEach(tool => {

    const listItem = document.createElement("li");

    listItem.textContent = tool;

    toolsList.appendChild(listItem);

  });


  // Project focus
  document.querySelector("#detailResults").textContent =
    project.results ||
    `This ${project.type.toLowerCase()} project focuses on ${project.category.toLowerCase()}.`;


  // FAQ answers
  document.querySelector("#faqAnswerOne").textContent =
    project.faqOne || project.description;

  document.querySelector("#faqAnswerTwo").textContent =
    project.faqTwo || project.tools.join(", ");
  // FAQ questions
  const faqQuestionOne = document.querySelector("#faqQuestionOne");
  const faqQuestionTwo = document.querySelector("#faqQuestionTwo");

  if (faqQuestionOne) {
    faqQuestionOne.textContent =
      project.id === 0
        ? "How do I view a specific project?"
        : "What is this project about?";
  }

  if (faqQuestionTwo) {
    faqQuestionTwo.textContent =
      project.id === 0
        ? "What information is available on a detail page?"
        : "What tools were used?";
  }

  // Sidebar metadata
  document.querySelector("#metaCategory").textContent =
    project.category;

  document.querySelector("#metaType").textContent =
    project.type;

  document.querySelector("#metaTools").textContent =
    project.tools.join(", ");


  // Update browser tab title
  document.title = `${project.title} | Project Atlas`;

}


// Initialize project details
renderProjectDetails();


// ========================================
// 3. Saved Projects Counter
// ========================================

// Read saved project IDs from localStorage
function getSavedProjects() {

  let savedProjects = [];

  try {

    savedProjects =
      JSON.parse(localStorage.getItem("savedProjects")) || [];

    if (!Array.isArray(savedProjects)) {
      savedProjects = [];
    }

  } catch (error) {

    savedProjects = [];

  }

  return savedProjects;

}


// ========================================
// 4. Welcome Dialog for Project 0
// ========================================

// Display the introduction dialog
function initializeWelcomeDialog() {

  const project = getSelectedProject();

  // Only display the dialog for Project 0
  if (!project || project.id !== 0) {
    return;
  }

  const dialog = document.querySelector("#welcomeDialog");

  const closeButton =
    document.querySelector("#closeWelcomeDialog");

  const dismissButton =
    document.querySelector("#dismissWelcomeDialog");

  const savedCount =
    document.querySelector("#welcomeSavedCount");

  if (!dialog) {
    return;
  }


  // Display saved project count
  const savedProjects = getSavedProjects();

  if (savedCount) {
    savedCount.textContent = savedProjects.length;
  }


  // Open welcome dialog
  dialog.showModal();


  // Close using X button
  if (closeButton) {

    closeButton.addEventListener("click", () => {
      dialog.close();
    });

  }


  // Close using Continue Reading button
  if (dismissButton) {

    dismissButton.addEventListener("click", () => {
      dialog.close();
    });

  }

}


// Initialize welcome dialog
initializeWelcomeDialog();

// ========================================
// 5. Navbar Saved Counter
// ========================================

// Display saved project count in the navbar
function updateNavbarSavedCount() {

  const savedCount = document.querySelector("#savedCount");

  if (!savedCount) {
    return;
  }

  const savedProjects = getSavedProjects();

  savedCount.textContent = savedProjects.length;
}

// Initialize navbar saved counter
updateNavbarSavedCount();