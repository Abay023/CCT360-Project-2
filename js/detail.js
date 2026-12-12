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

  const projectId = Number(urlParams.get("id"));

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
    project.description;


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
    `This ${project.type.toLowerCase()} project focuses on ${project.category.toLowerCase()}.`;


  // FAQ answers
  document.querySelector("#faqAnswerOne").textContent =
    project.description;

  document.querySelector("#faqAnswerTwo").textContent =
    project.tools.join(", ");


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