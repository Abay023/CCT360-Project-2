# Project Atlas

**CCT360 Project 2 | Personal Project Catalogue**  
**Created by:** Livia Hu

## Theme and purpose

Project Atlas is a responsive personal portfolio catalogue that brings together projects in visual design, interface design, geospatial analysis, user research, event planning, academic writing, and data visualization. Visitors can search, filter, save, and explore projects through a consistent three-page interface.

## Pages

- **Home (`index.html`)**: Introduction, dynamic project cards, search, category filters, and Save buttons.
- **Details (`detail.html`)**: Project-specific information loaded using the URL's `id` parameter, including an overview, tools, results, and FAQs. Project 0 serves as a guide.
- **Contact (`contact.html`)**: Demonstration contact form with validation and a live message character counter. **No message is actually sent.**

## Features

- Bootstrap 6 responsive grid and components, with a shared navbar, narrow-screen drawer, and footer.
- Light/dark mode toggle that updates the page theme, button text, and `aria-pressed`.
- Eight portfolio cards rendered dynamically from `js/data.js`, plus a guide item in the data.
- Live search and category filtering.
- Save/Unsave buttons and a navbar saved-project counter, with selections stored in browser `localStorage`.
- Dynamic project details, an FAQ accordion, and a guide dialog.
- Read more / Show less controls for the Home introduction and longer Details overviews.
- Contact form validation and a live character counter (500-character limit).
- Custom design tokens in `css/style.css`, plus custom CSS Grid and Flexbox layouts.

## Technology

HTML5, CSS3, Bootstrap 6 (local CSS and JavaScript bundle), vanilla JavaScript, DOM events, browser `localStorage`, and Figma.

## File structure

```text
CCT360-Project-2/
├── index.html
├── detail.html
├── contact.html
├── css/
│   ├── bootstrap.min.css
│   └── style.css
├── js/
│   ├── bootstrap.bundle.min.js
│   ├── data.js
│   ├── main.js
│   ├── detail.js
│   └── contact.js
├── images/
├── design/
└── README.md
```

## How to use

1. Open `index.html` or the published GitHub Pages site.
2. Search for a project or filter by category.
3. Click **Details** to view an individual project.
4. Use **Save** to add or remove projects from the saved count.
5. Toggle light/dark mode using the navbar button.
6. Visit **Contact** to try the demonstration form.

## Design documentation

The `design/` folder contains screenshots of Figma designs created by **Livia Hu**, including design tokens, desktop and mobile page layouts, and grid planning. The website's custom CSS tokens are intended to follow this Figma style guide.

## Image credits

Most images in `images/` are **third-party placeholder images** used to illustrate the portfolio catalogue; they are not claimed as original artwork. The `design/` screenshots are original Figma design documentation by Livia Hu.

| File | Usage | Credit status |
| --- | --- | --- |
| `data-analysis.jpg` | Data Analysis & Visualization | External placeholder; original source to be added |
| `event.jpg` | Event Planning & Coordination | External placeholder; original source to be added |
| `figma-redesign.jpg` | Website Interface Redesign | External placeholder; original source to be added |
| `find-way.jpg` | Project guide | External placeholder; original source to be added |
| `project-atlas.jpg` | Project Atlas image | From External source  |
| `radio-design.jpg` | Retro-Modern Radio Design | External placeholder; original source to be added |
| `research.jpg` | Academic Research & Writing | External placeholder; original source to be added |
| `satellite.jpg` | Satellite Imagery Analysis | External placeholder; original source to be added |
| `usability.jpg` | Usability Testing & Evaluation | External placeholder; original source to be added |
| `wildfire.png` | Wildfire Spatial Analysis | External source, used in original project |
| `design/*` | Figma design screenshots | Livia Hu, original design documentation |

**All these sources are Educational use alone does not establish reuse permission.**  

## AI tools statement

**Microsoft Copilot were used as development assistants, particularly for some functionality in JavaScript, as mentioned in comments.** It also assisted with code organization, debugging suggestions, rubric checks, wording of some project overviews, and README drafting.

I reviewed and adapted AI-suggested code to the Project Atlas structure, connected it to my HTML and project data, and made design and content decisions for the website. 

## Accessibility and testing

The project uses semantic HTML landmarks, labeled form controls, image `alt` attributes, and native keyboard-operable links and buttons. Interactive toggles update ARIA state where appropriate. 

