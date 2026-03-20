const profile = {
  roles: [
    "BCA Student Developer",
    "React + TypeScript Builder",
    "Python Simulation Explorer",
    "Swift iOS Learner"
  ],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    university: "Chaudhary Charan Singh University, Meerut",
    semester: "3rd Semester",
    location: "Meerut, India"
  },
  skills: [
    "C",
    "C++",
    "Python",
    "TypeScript",
    "Swift",
    "React",
    "Data Structures",
    "Problem Solving",
    "Software Development Fundamentals",
    "Logic Building",
    "Research Skills",
    "Communication",
    "Excel"
  ],
  projects: [
    {
      title: "BrainSync (Flagship)",
      description: "A student-focused platform for notes, PYQs, and video lectures, built using React + TypeScript to solve real academic problems."
    },
    {
      title: "Cloth Simulation",
      description: "Developed a Python + Pygame cloth simulation with constraint systems, mathematical modeling, and physics-based behavior."
    },
    {
      title: "iOS Clock App",
      description: "Built in Swift with analog clock, stopwatch features, and clean UI design to explore Apple platform development."
    }
  ],
  certifications: [
    "Canva: AI Skills for Students",
    "Canva: Visual Suite",
    "Oracle: Oracle Cloud Infrastructure AI Foundations",
    "Unstop: CodeClash Participation"
  ],
  contacts: [
    { label: "Location", value: "Meerut, India", link: "#" },
    { label: "University", value: "CCSU, Meerut", link: "#education" },
    { label: "Career Direction", value: "Full-stack / Software Developer (Student & Productivity Tools)", link: "#" }
  ]
};

const typingElement = document.getElementById("typing-line");
const skillsList = document.getElementById("skills-list");
const projectsGrid = document.getElementById("projects-grid");
const terminalLog = document.getElementById("terminal-log");
const contactLinks = document.getElementById("contact-links");
const certificationsList = document.getElementById("certifications-list");
const educationDetails = document.getElementById("education-details");
const year = document.getElementById("year");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRoles() {
  const currentRole = profile.roles[roleIndex];

  if (!deleting) {
    typingElement.textContent = `> ${currentRole.slice(0, charIndex++)}`;
    if (charIndex > currentRole.length) {
      deleting = true;
      setTimeout(typeRoles, 900);
      return;
    }
  } else {
    typingElement.textContent = `> ${currentRole.slice(0, charIndex--)}`;
    if (charIndex < 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % profile.roles.length;
    }
  }

  setTimeout(typeRoles, deleting ? 45 : 75);
}

function renderSkills() {
  profile.skills.forEach((skill) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = skill;
    skillsList.appendChild(chip);
  });
}

function renderProjects() {
  profile.projects.forEach((project) => {
    const item = document.createElement("article");
    item.className = "project";
    item.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p>`;
    projectsGrid.appendChild(item);
  });
}

function renderContacts() {
  profile.contacts.forEach((contact) => {
    if (contact.link.startsWith("#")) {
      const line = document.createElement("p");
      line.textContent = `${contact.label}: ${contact.value}`;
      contactLinks.appendChild(line);
      return;
    }

    const link = document.createElement("a");
    link.href = contact.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${contact.label}: ${contact.value}`;
    contactLinks.appendChild(link);
  });
}

function renderCertifications() {
  profile.certifications.forEach((certification) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = certification;
    certificationsList.appendChild(chip);
  });
}

function renderEducation() {
  const lines = [
    `Degree: ${profile.education.degree}`,
    `University: ${profile.education.university}`,
    `Current Stage: ${profile.education.semester}`,
    `Location: ${profile.education.location}`
  ];

  lines.forEach((text) => {
    const line = document.createElement("p");
    line.textContent = text;
    educationDetails.appendChild(line);
  });
}

function streamTerminalLogs() {
  const lines = [
    "[boot] Initializing portfolio shell for Kunal Sharma...",
    "[scan] Loaded modules: about, education, skills, projects, certifications, contact",
    "[ok] BrainSync flagged as primary showcase project",
    "[ok] Multi-domain profile synced: Web + Simulation + iOS",
    "[ready] Open to software developer opportunities"
  ];

  let i = 0;
  function pushLine() {
    if (i < lines.length) {
      terminalLog.textContent += `${lines[i]}\n`;
      i += 1;
      setTimeout(pushLine, 430);
    }
  }

  pushLine();
}

function startMatrix() {
  const canvas = document.getElementById("matrix-bg");
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  const alphabet = "01アイウエオカキクケコサシスセソ";
  const fontSize = 15;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = new Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff2f2f";
    ctx.font = `${fontSize}px monospace`;

    for (let c = 0; c < drops.length; c++) {
      const char = alphabet[Math.floor(Math.random() * alphabet.length)];
      ctx.fillText(char, c * fontSize, drops[c] * fontSize);

      if (drops[c] * fontSize > canvas.height && Math.random() > 0.976) {
        drops[c] = 0;
      }
      drops[c]++;
    }

    if (columns !== Math.floor(canvas.width / fontSize)) {
      columns = Math.floor(canvas.width / fontSize);
      drops = new Array(columns).fill(1);
    }
  }

  setInterval(draw, 48);
}

function init() {
  renderEducation();
  renderSkills();
  renderProjects();
  renderCertifications();
  renderContacts();
  streamTerminalLogs();
  typeRoles();
  startMatrix();
  year.textContent = new Date().getFullYear();
}

init();
