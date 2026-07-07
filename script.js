const projects = [
  {
    title: "Intelligent Line Balancer",
    context: "Work project",
    type: "Manufacturing Optimization",
    problem: "Line balancing decisions were highly manual and depended on historical production information.",
    solution: "A tool that uses historical MES data to estimate headcount, takt time, evaluate the best line type, and export layout drawings.",
    tools: "Python, MES data, optimization logic, DWG export, manufacturing analytics",
    impact: "Supports faster line configuration decisions with a clearer connection between production history, staffing needs and layout planning.",
    tags: ["Python", "MES", "Optimization", "Manufacturing", "DWG"]
  },
  {
    title: "Smart Andon Issue Tracker",
    context: "Work project",
    type: "Power Platform / Manufacturing Workflow",
    problem: "Production line issues caused by external departments or third parties needed better traceability and faster communication.",
    solution: "A Power App that tracks issues in the line and triggers automated notifications to the responsible person or area.",
    tools: "Power Apps, Power Automate, SharePoint, workflow automation",
    impact: "Improves ownership, visibility and response time for production blockers.",
    tags: ["Power Apps", "Power Automate", "SharePoint", "Andon", "Manufacturing"]
  },
  {
    title: "MIRs Automation App",
    context: "Work project",
    type: "Document Automation",
    problem: "MIR information was manually captured and shared between departments, creating extra work and communication gaps.",
    solution: "A Power App supported by Power Automate that performs HTTP requests to SharePoint, auto-fills MIR data, and generates the correct printable format.",
    tools: "Power Apps, Power Automate, HTTP Request, SharePoint, document automation",
    impact: "Reduces repeated data entry and standardizes document generation for easier cross-functional use.",
    tags: ["Power Apps", "Power Automate", "HTTP", "SharePoint"]
  },
  {
    title: "Real-Time Efficiency Dashboard",
    context: "Work project",
    type: "Manufacturing Analytics",
    problem: "Efficiency was reviewed too late, making it harder to react before the end of the shift.",
    solution: "A Power BI dashboard that monitors line efficiency in real time using MES and SAP data to anticipate performance issues.",
    tools: "Power BI, MES, SAP, data modeling, manufacturing KPIs",
    impact: "Helps production teams detect performance issues earlier and act during the shift.",
    tags: ["Power BI", "MES", "SAP", "Analytics"]
  },
  {
    title: "Tool Request App",
    context: "Work project",
    type: "Power Platform / Production Support",
    problem: "Tool requests for production lines needed better control and traceability.",
    solution: "A Power App for submitting and tracking tool requests in productive lines.",
    tools: "Power Apps, Power Automate, SharePoint",
    impact: "Creates a cleaner request flow and improves visibility over production support needs.",
    tags: ["Power Apps", "Power Automate", "Tools", "Manufacturing"]
  },
  {
    title: "Furnace Temperature Monitoring",
    context: "Internship project",
    type: "Power Platform / Process Monitoring",
    problem: "Furnace temperature needed better digital control and automatic alerts when values were too high.",
    solution: "A Power App to register furnace temperatures and send alerts through Power Automate when temperature exceeded limits.",
    tools: "Power Apps, Power Automate, alerts, process monitoring",
    impact: "Supports faster response to process deviations and creates a digital record for monitoring.",
    tags: ["Power Apps", "Power Automate", "Alerts", "Process Monitoring"]
  },
  {
    title: "Chemical Alloy Analysis",
    context: "Internship project",
    type: "Data Analysis / Quality",
    problem: "Manual data capture in lead ingot alloy records created inconsistencies and made it difficult to identify quality trends.",
    solution: "Descriptive analysis to identify patterns, trends, variation and manual capture issues in chemical alloy data.",
    tools: "Python, Excel, data cleaning, descriptive analysis, quality analytics",
    impact: "Makes quality variation and data capture issues easier to detect and discuss.",
    tags: ["Python", "Data Analysis", "Quality", "Manufacturing"]
  },
  {
    title: "AI Manufacturing Chatbot",
    context: "Work project",
    type: "AI Support Tool",
    problem: "Operators needed faster access to standardized work instructions and documentation.",
    solution: "A chatbot that reads embedded PDF documents and answers questions naturally about work instructions and standard procedures.",
    tools: "Python, RAG, PDF parsing, embeddings, natural language processing",
    impact: "Turns static documentation into faster operational support for day-to-day questions.",
    tags: ["Python", "RAG", "PDF", "AI Support", "Manufacturing"]
  },
  {
    title: "AI Work Instructions Generator",
    context: "Work project",
    type: "AI Documentation Tool",
    problem: "Creating clear work instructions from processes and photos can be slow and inconsistent.",
    solution: "A tool that generates work instructions from a process description and uploaded photos while checking PDF standards for process clarity.",
    tools: "Python, computer vision, PDF standards, generative AI, documentation automation",
    impact: "Speeds up documentation work and encourages clearer, more standardized process descriptions.",
    tags: ["AI", "Computer Vision", "PDF", "Work Instructions"]
  },
  {
    title: "Predictive Modeling Projects",
    context: "Academic / Hackathon project",
    type: "Machine Learning",
    problem: "Business and logistics decisions needed predictive insights from historical data.",
    solution: "Predictive models for logistics optimization and store performance prediction.",
    tools: "Python, machine learning, data preprocessing, classification, clustering, predictive analytics",
    impact: "Explores how historical data can support planning, classification and optimization decisions.",
    tags: ["Machine Learning", "Python", "Predictive Analytics"]
  }
];

const projectGrid = document.querySelector("#projectGrid");
const modal = document.querySelector("#projectModal");
const modalTitle = document.querySelector("#modalTitle");
const modalCategory = document.querySelector("#modalCategory");
const modalType = document.querySelector("#modalType");
const modalContext = document.querySelector("#modalContext");
const modalProblem = document.querySelector("#modalProblem");
const modalSolution = document.querySelector("#modalSolution");
const modalTools = document.querySelector("#modalTools");
const modalImpact = document.querySelector("#modalImpact");
const modalTags = document.querySelector("#modalTags");
const modalClose = document.querySelector(".modal-close");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");
const stationReadout = document.querySelector("#stationReadout");
const andonState = document.querySelector("#andonState");

function createTagList(tags) {
  return tags.map((tag) => `<span>${tag}</span>`).join("");
}

function renderProjects() {
  projectGrid.innerHTML = projects.map((project, index) => `
    <button class="project-card" type="button" data-index="${index}">
      <span>${project.type}</span>
      <h3>${project.title}</h3>
      <p>${project.problem}</p>
      <small>${project.context}</small>
      <div class="tag-list">${createTagList(project.tags.slice(0, 3))}</div>
    </button>
  `).join("");
}

function openProjectModal(project) {
  modalCategory.textContent = "Project Module";
  modalTitle.textContent = project.title;
  modalType.textContent = project.type;
  modalContext.textContent = project.context;
  modalProblem.textContent = project.problem;
  modalSolution.textContent = project.solution;
  modalTools.textContent = project.tools;
  modalImpact.textContent = project.impact;
  modalTags.innerHTML = createTagList(project.tags);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

function closeProjectModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function updateAndonStatus(button) {
  document.querySelectorAll(".andon").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  andonState.textContent = button.dataset.status;
}

function updateActiveNav() {
  const currentSection = [...document.querySelectorAll("main section")]
    .filter((section) => section.getBoundingClientRect().top <= 120)
    .pop();

  if (!currentSection) return;

  navAnchors.forEach((anchor) => {
    anchor.classList.toggle("active", anchor.getAttribute("href") === `#${currentSection.id}`);
  });
}

renderProjects();

projectGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".project-card");
  if (!card) return;
  openProjectModal(projects[Number(card.dataset.index)]);
});

modalClose.addEventListener("click", closeProjectModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeProjectModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProjectModal();
  }
});

document.querySelectorAll(".station").forEach((station) => {
  station.addEventListener("mouseenter", () => {
    stationReadout.textContent = station.dataset.station;
  });

  station.addEventListener("click", () => {
    document.querySelectorAll(".station").forEach((item) => item.classList.remove("active"));
    station.classList.add("active");
    stationReadout.textContent = station.dataset.station;
  });
});

document.querySelectorAll(".andon").forEach((button) => {
  button.addEventListener("click", () => updateAndonStatus(button));
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);
