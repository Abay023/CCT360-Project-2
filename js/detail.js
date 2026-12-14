// ========================================
// Project Atlas - Detail Page JavaScript
// CCT360 Project 2
// ========================================


// ========================================
// 1. Dark Mode Toggle
// ========================================

// Shared dark mode toggle is handled by main.js.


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


  // Project overview (with "Read More" functionality)
  const overviewText = project.overview || project.description || "";

  const overview = document.querySelector("#detailOverview");
  const moreButton = document.querySelector("#readMoreBtn");
  const moreContent = document.querySelector("#readMoreContent");

  // Split the overview into complete sentences
  const sentences = overviewText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];

  // Show the first two sentences
  const preview = sentences.slice(0, 2).join(" ").trim();

  // Keep the remaining sentences hidden
  const remaining = sentences.slice(2).join(" ").trim();

  overview.textContent = preview;

  if (moreButton && moreContent) {

    moreContent.textContent = remaining;

    const hasMore = remaining.length > 0;

    moreButton.hidden = !hasMore;
    moreContent.hidden = true;

    moreButton.textContent = "Read more";
    moreButton.setAttribute("aria-expanded", "false");

  }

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