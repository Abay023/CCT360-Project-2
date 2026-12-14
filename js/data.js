const projects = [

  // Project 0: Details Page Introduction
  {
    id: 0,
    title: "How to Explore Project Details",
    category: "User Guide",
    description: "Welcome to the Details page! Here, you can explore individual projects and learn more about their background, methods, tools, and outcomes.",
    image: "images/find-way.jpg",
    tools: ["Project Browsing", "Project Details", "Saved Projects"],
    type: "Page Guide",
    overview: "To get started, return to the Home page and browse the project catalogue. You can use the search bar or category filters to find projects that interest you. Click the Details button on any project card to open its individual detail page. Each detail page brings together the project's purpose, methods, tools, and outcomes. Review the Project Overview first, then explore the methods, project focus, and frequently asked questions for more context. The sidebar provides a quick summary of the project's category, type, and tools. To keep track of projects that interest you, use the Save button on their Home page cards and check the saved-project count in the navigation bar.",
    results: "Each project detail page provides an overview of the project, the methods and tools used, its main focus, and additional information. You can also explore the FAQ section and project information sidebar.",
    faqOne: "Go to the Home page, find a project that interests you, and click the Details button on its card. The selected project's information will appear on this page.",
    faqTwo: "Each detail page includes a project overview, methods and tools, project focus, frequently asked questions, and a sidebar with project information."
  },

  // Project #: Project Cards
  {
    id: 1,
    title: "Wildfire Spatial Analysis",
    category: "GIS & Remote Sensing",
    description: "Exploring wildfire patterns and environmental conditions through geographic information systems and spatial analysis.",
    image: "images/wildfire.png",
    tools: ["ArcGIS", "Spatial Analysis"],
    type: "Geospatial Research",
    overview: "This project explores the environmental impacts of wildfire using geographic information systems and remote sensing. It focuses on identifying affected areas and understanding changes in vegetation. Spatial analysis helps compare the distribution of fire-affected areas with surrounding environmental conditions. Vegetation indices offer another way to examine changes visible in remotely sensed imagery. ArcGIS is used to organize and interpret spatial information, while the maps help communicate where changes occurred. The project brings these observations together to support a clearer interpretation of wildfire-related environmental change.",
    results: "The project examines wildfire-affected areas through spatial analysis and vegetation indices to support the interpretation of environmental changes.",
    faqOne: "This project investigates wildfire impacts on vegetation by comparing geographic and satellite imagery data.",
    faqTwo: "ArcGIS and spatial analysis techniques are used to process, visualize, and interpret geographic information."
  },

  {
    id: 2,
    title: "Satellite Imagery Analysis",
    category: "GIS & Remote Sensing",
    description: "Investigating environmental changes using satellite imagery and remote sensing techniques.",
    image: "images/satellite.jpg",
    tools: ["Remote Sensing", "Image Analysis"],
    type: "Environmental Research",
    overview: "This project explores how satellite imagery can be used to observe environmental conditions and changes over time. It focuses on interpreting patterns in remotely sensed images rather than relying only on written descriptions of a landscape. Images from different periods can be compared to examine visible changes in land cover and vegetation. Remote sensing methods help distinguish patterns across larger areas that would be difficult to observe from a single ground location. The analysis also considers how image characteristics and interpretation choices affect the conclusions. Visual comparisons make the findings easier to communicate to an audience unfamiliar with the source imagery.",
    results: "The project focuses on interpreting satellite imagery, identifying spatial patterns, and understanding environmental changes through remote sensing.",
    faqOne: "This project examines environmental changes using satellite imagery and image analysis techniques.",
    faqTwo: "Remote sensing and image analysis techniques are used to interpret satellite data."
  },

  {
    id: 3,
    title: "Usability Testing & Evaluation",
    category: "UX Research",
    description: "Evaluating digital interfaces through usability testing to identify accessibility and user experience issues.",
    image: "images/usability.jpg",
    tools: ["Usability Testing", "User Research"],
    type: "UX Research",
    overview: "This project investigates how users interact with digital interfaces and identifies usability challenges through user research and testing. It focuses on how navigation, information organization, and interface feedback affect the user experience. Observations from usability tasks can reveal where people hesitate, take unexpected paths, or misunderstand labels. These observations are organized into themes so that individual issues can be connected to broader design patterns. The evaluation considers accessibility and clarity alongside task completion. The resulting insights can guide more focused interface improvements and future testing.",
    results: "The project focuses on identifying navigation difficulties, understanding user expectations, and developing recommendations for improving usability.",
    faqOne: "This project evaluates the usability of a digital interface by observing how participants complete tasks and interact with its features.",
    faqTwo: "Usability testing and user research methods are used to collect feedback and identify opportunities for improvement."
  },

  {
    id: 4,
    title: "Website Interface Redesign",
    category: "UX/UI Design",
    description: "Redesigning a digital interface in Figma to improve navigation, usability, and visual consistency.",
    image: "images/figma-redesign.jpg",
    tools: ["Figma", "Prototyping"],
    type: "Interface Design",
    overview: "This project explores redesigning a digital interface in Figma to improve navigation, usability, and visual consistency. The redesign focuses on making the interface easier to understand while maintaining a coherent visual system. Existing navigation and content structures are reviewed to identify places where users may need clearer guidance. Layouts and components are then organized into a more consistent interface. Figma supports the development and comparison of design options before implementation. The project illustrates how interface decisions can connect visual presentation with practical usability goals.",
    results:
      "The project focuses on developing an improved interface through design exploration, prototyping, and user-centered design principles.",
    faqOne:
      "This project involves redesigning a website interface to improve the overall user experience.",
    faqTwo:
      "Figma and prototyping techniques are used to develop and communicate interface design ideas."
  },

  {
    id: 5,
    title: "Retro-Modern Radio Design",
    category: "Visual Design",
    description: "Exploring Chinese cultural heritage through a retro-modern radio concept, 3D modelling, materials, and visual presentation.",
    image: "images/radio-design.jpg",
    tools: ["Adobe Substance 3D", "Photoshop"],
    type: "Product Design",
    overview: "This project develops a retro-modern radio concept inspired by Chinese cultural heritage and contemporary interior design. It explores how familiar materials and forms can carry cultural references into a modern product. The radio body was refined with smoother curves and adjusted knob proportions to create a more balanced silhouette. Subtle details on the legs and controls reinforce the vintage character. Rosewood grain, copper-green patina, and dark metal finishes were explored in Adobe Substance 3D Stager. Lighting and presentation images help show how the concept could fit into a modern Chinese-style home.",
    results:
      "The design combines traditional visual influences with modern materials, 3D modelling, and digital presentation techniques.",
    faqOne:
      "This project develops a retro-modern radio concept inspired by Chinese cultural heritage and contemporary interior design.",
    faqTwo:
      "Adobe Substance 3D and Photoshop are used to develop materials, textures, lighting, and visual presentations."
  },

  {
    id: 6,
    title: "Event Planning & Coordination",
    category: "Event Management",
    description: "Documenting event planning processes, including scheduling, coordination, and communication.",
    image: "images/event.jpg",
    tools: ["Event Planning", "Project Coordination"],
    type: "Event Management",
    overview: "This project documents event planning and coordination, from early preparation to communication during the process. It focuses on turning a shared goal into manageable tasks and a clear schedule. Planning includes identifying responsibilities, setting milestones, and keeping track of work that depends on other tasks. Communication helps participants understand what needs to happen and when. Regular progress checks make it easier to identify delays and adjust plans. The project highlights how organization and coordination support collaborative activities.",
    results:
      "The project focuses on developing effective organizational workflows, coordinating responsibilities, and supporting event preparation.",
    faqOne:
      "This project explores how event planning and coordination contribute to organizing activities and managing collaborative responsibilities.",
    faqTwo:
      "Event planning and project coordination methods are used to organize schedules, communicate responsibilities, and monitor progress."
  },

  {
    id: 7,
    title: "Academic Research & Writing",
    category: "Research",
    description: "Developing research questions, reviewing academic literature, and communicating findings through structured academic writing.",
    image: "images/research.jpg",
    tools: ["Literature Review", "Academic Writing"],
    type: "Academic Research",
    overview: "This project explores academic research and writing as a process of developing questions and communicating evidence-based ideas. It focuses on connecting a research topic with relevant literature and a clear argument. The process begins by narrowing a broad interest into questions that can be examined through available sources. Literature is reviewed to identify recurring concepts, different perspectives, and gaps in understanding. Findings are organized into a structure that distinguishes evidence from interpretation. Revision improves the clarity and consistency of the final written discussion.",
    results:
      "The project focuses on organizing research information, evaluating academic sources, and developing structured written arguments.",
    faqOne:
      "This project documents the process of conducting academic research and communicating ideas through scholarly writing.",
    faqTwo:
      "Literature review and academic writing techniques are used to examine research topics and develop evidence-based discussions."
  },

  {
    id: 8,
    title: "Data Analysis & Visualization",
    category: "Data Analysis",
    description: "Exploring datasets through analytical methods and communicating findings using visualizations.",
    image: "images/data-analysis.jpg",
    tools: ["Python", "Data Visualization"],
    type: "Data Analysis",
    overview: "This project explores how datasets can be collected, organized, analyzed, and visualized to identify meaningful patterns. It focuses on making complex information easier to interpret and communicate. Data preparation includes checking formats, organizing variables, and addressing inconsistencies that could affect analysis. Python can be used to explore relationships and summarize observations across a dataset. Charts and other visualizations help make patterns visible to readers. The project emphasizes clear explanations of what the data shows and where interpretation requires care.",
    results:
      "The project focuses on using data analysis and visualization techniques to interpret information and communicate findings clearly.",
    faqOne:
      "This project examines how data analysis can help identify patterns and support the interpretation of complex information.",
    faqTwo:
      "Python and data visualization techniques are used to process datasets, explore patterns, and present analytical results."
  }
];