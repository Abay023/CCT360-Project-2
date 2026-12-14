// ========================================
// Project Atlas - Main JavaScript
// CCT360 Project 2
// ========================================


// ----------------------------------------
// 1. Read More / Show Less Introduction
// ----------------------------------------

const noteInfo = document.querySelector("#note");
const noteButton = document.querySelector("#noteBtn");

// Toggle introduction visibility
if (noteInfo && noteButton) {

  noteButton.addEventListener("click", () => {

    const hideStatus = noteInfo.classList.toggle("d-none");

    if (hideStatus === true) {

      noteButton.textContent = "Read more";
      noteButton.setAttribute("aria-expanded", "false");

    } else {

      noteButton.textContent = "Show less";
      noteButton.setAttribute("aria-expanded", "true");

    }

  });

}


// ----------------------------------------
// 2. Dark Mode Toggle
// ----------------------------------------

const themeBtn = document.querySelector("#themeBtn");

// Switch between light and dark themes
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


// ----------------------------------------
// 3. Generate Project Cards
// ----------------------------------------

// Create HTML for one project
function cardHTML(project) {

  return `
    <div class="col-12 md:col-6 lg:col-4">

      <article class="card h-100">

        <img
          src="${project.image}"
          class="card-img-top"
          alt="${project.title}"
          loading="lazy"
        >

        <div class="card-body d-flex flex-column">

          <p class="project-category">
            ${project.category}
          </p>

          <h3 class="card-title">
            ${project.title}
          </h3>

          <p class="card-text">
            ${project.description}
          </p>

          <p class="project-tools">
            <strong>Tools:</strong>
            ${project.tools.join(", ")}
          </p>

          <p class="project-type">
            <strong>Type:</strong>
            ${project.type}
          </p>

          <div class="d-flex gap-2 mt-auto">

            <a
              href="detail.html?id=${project.id}"
              class="btn-solid theme-primary">
              Details
            </a>

            <button
              type="button"
              class="btn-subtle theme-secondary save-btn"
              data-id="${project.id}"
              aria-pressed="false">
              Save
            </button>

          </div>

        </div>

      </article>

    </div>
  `;

}


// ----------------------------------------
// 4. Render Project Cards
// ----------------------------------------

const projectList = document.querySelector("#projectList");

const count = document.querySelector("#count");

const searchBox = document.querySelector("#searchBox");

const filterButtons =
  document.querySelectorAll(".filter-btn");

let activeCategory = "All";

// This section suggested by ChatGPT to keep the saved count won't be lost by page refresh, 
// but I modified it to use the correct variable name for the project list container.
// Store saved project IDs
let savedIds = [];

try {

  savedIds = JSON.parse(localStorage.getItem("savedProjects")) || [];

  if (!Array.isArray(savedIds)) {
    savedIds = [];
  }

} catch (error) {

  savedIds = [];

}


// Display projects based on search and category
function renderProjects() {

  if (!projectList) {
    return;
  }

  const searchText = searchBox
    ? searchBox.value.toLowerCase().trim()
    : "";

  const filteredProjects = projects.filter(project => {
    // Exclude the introduction project
    if (project.id === 0) {
      return false;
    }

    const matchesCategory =
      activeCategory === "All" ||
      project.category === activeCategory;

    const searchableText = [
      project.title,
      project.category,
      project.description,
      project.type,
      ...project.tools
    ].join(" ").toLowerCase();

    const matchesSearch =
      searchableText.includes(searchText);

    return matchesCategory && matchesSearch;

  });


  // Generate cards using data.js
  projectList.innerHTML =
    filteredProjects.map(cardHTML).join("");


  // Update result counter
  if (count) {

    count.textContent =
      `${filteredProjects.length} project(s) found`;

  }


  // Restore saved button appearance after rendering
  const saveButtons =
    projectList.querySelectorAll(".save-btn");

  saveButtons.forEach(button => {

    const id = Number(button.dataset.id);

    if (savedIds.includes(id)) {

      button.classList.add("is-saved");
      button.textContent = "Saved";
      button.setAttribute("aria-pressed", "true");

    }

  });

}


// ----------------------------------------
// 5. Search Projects
// ----------------------------------------

// Update project cards when the search changes
if (searchBox) {

  searchBox.addEventListener("input", () => {

    renderProjects();

  });

}


// ----------------------------------------
// 6. Category Filtering
// ----------------------------------------

// Update the active category and its button
filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    activeCategory = button.dataset.category;

    filterButtons.forEach(btn => {

      const isActive = btn === button;

      btn.classList.toggle("is-active", isActive);

      btn.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });

    renderProjects();

  });

});


// ----------------------------------------
// 7. Save / Unsave Projects
// ----------------------------------------

const savedCount =
  document.querySelector("#savedCount");

// Handle clicks on dynamically generated Save buttons
if (projectList) {

  projectList.addEventListener("click", event => {

    const button = event.target.closest(".save-btn");

    if (!button) {
      return;
    }

    const id = Number(button.dataset.id);

    const isSaved =
      button.classList.toggle("is-saved");

    button.textContent =
      isSaved ? "Saved" : "Save";

    button.setAttribute(
      "aria-pressed",
      String(isSaved)
    );

    if (isSaved) {

      if (!savedIds.includes(id)) {
        savedIds.push(id);
      }

    } else {

      const index = savedIds.indexOf(id);

      if (index !== -1) {
        savedIds.splice(index, 1);
      }

    }

    // This section suggested by ChatGPT ensures that every Save or Unsave action updates both:
    //  - The saved-project counter on the homepage
    //  - The stored project IDs used by the Details introduction dialog
    // Save updated project IDs
    localStorage.setItem(
      "savedProjects",
      JSON.stringify(savedIds)
    );

    // Update saved counter
    if (savedCount) {
      savedCount.textContent = savedIds.length;
    }

  });

}


// ----------------------------------------
// 8. Initialize Project Catalogue
// ----------------------------------------

// Render all eight projects when the page loads
renderProjects();
// Without this change, the saved buttons might correctly show Saved, 
// but the counter could still display 0 after refreshing.
// Restore saved counter when the page loads
if (savedCount) {
  savedCount.textContent = savedIds.length;
}

// ----------------------------------------
// 9. Live Character Counter (Contact)
// ----------------------------------------
const messageInput = document.querySelector("#message");
const characterCount = document.querySelector("#charCount");
if (messageInput && characterCount) {
  const updateCharacterCount = () => {
    characterCount.textContent = `${messageInput.value.length} / 500 characters`;
  };
  messageInput.addEventListener("input", updateCharacterCount);
  updateCharacterCount();
}

// ----------------------------------------
// 10. Read More / Show Less (Details)
// ----------------------------------------
const readMoreBtn = document.querySelector("#readMoreBtn");
const readMoreContent = document.querySelector("#readMoreContent");
if (readMoreBtn && readMoreContent) {
  readMoreBtn.addEventListener("click", () => {
    const willExpand = readMoreContent.hidden;
    readMoreContent.hidden = !willExpand;
    readMoreBtn.textContent = willExpand ? "Show less" : "Read more";
    readMoreBtn.setAttribute("aria-expanded", String(willExpand));
  });
}
