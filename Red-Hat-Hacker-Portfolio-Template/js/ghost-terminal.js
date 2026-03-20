(function () {
  const output = document.getElementById("lab-output");
  const form = document.getElementById("lab-form");
  const input = document.getElementById("lab-input");

  if (!output || !form || !input) return;

  const commands = {
    help: [
      "Available commands:",
      "  help        -> show all commands",
      "  profile     -> core identity summary",
      "  skills      -> key technical stack",
      "  projects    -> flagship projects",
      "  certs       -> certifications",
      "  strengths   -> core strengths",
      "  goals       -> developer goals",
      "  links       -> social/contact links",
      "  roadmap     -> 90-day growth mission",
      "  clear       -> clear terminal"
    ].join("\n"),
    profile: [
      "Name: Kunal Sharma",
      "Education: BCA (3rd Semester)",
      "University: Chaudhary Charan Singh University, Meerut",
      "Location: Meerut, India",
      "Identity: Builder-first aspiring software developer"
    ].join("\n"),
    skills: [
      "Languages: C, C++, Python, TypeScript, Swift (basic), JavaScript",
      "Web: React, HTML, CSS",
      "Core: Data Structures, Programming Fundamentals, Software Development Basics",
      "Tools: Git, GitHub",
      "Other: Research Skills, Communication, Excel, Internet Security Awareness"
    ].join("\n"),
    projects: [
      "1) BrainSync -> notes + PYQs + video lectures platform (React + TypeScript)",
      "2) Cloth Simulation -> physics + constraints in Python/Pygame",
      "3) iOS Clock App -> analog clock + stopwatch using Swift"
    ].join("\n"),
    certs: [
      "Canva: AI Skills for Students",
      "Canva: Meet Canva's Visual Suite",
      "Oracle: OCI 2025 Certified AI Foundations Associate",
      "Unstop: CodeClash Foundations Round Participation"
    ].join("\n"),
    strengths: [
      "- Strong problem-solving mindset",
      "- Learns by building real projects",
      "- Consistent and self-motivated",
      "- Focused on practical real-world solutions",
      "- Quick learner and adaptable"
    ].join("\n"),
    goals: [
      "- Become a skilled software developer",
      "- Build impactful real-world applications",
      "- Contribute to open source",
      "- Gain internship experience",
      "- Continuously learn new technologies"
    ].join("\n"),
    links: [
      "Email: sharmakunal7184@gmail.com",
      "LinkedIn: https://www.linkedin.com/in/kunal-sharma-2a8558322/",
      "X (Twitter): https://x.com/KunalSharm46342",
      "Reddit: https://www.reddit.com/user/kakshi_uchia_2938/",
      "Pinterest: https://in.pinterest.com/sharmakunal7184/",
      "Instagram: https://www.instagram.com/kunal.panditx/"
    ].join("\n"),
    roadmap: [
      "90-Day Builder Roadmap:",
      "- Week 1-4: Improve BrainSync auth + dashboard",
      "- Week 5-8: Build REST API + database integration",
      "- Week 9-12: Deploy full-stack app + publish case study"
    ].join("\n")
  };

  function appendLine(text) {
    output.textContent += `${text}\n`;
    output.scrollTop = output.scrollHeight;
  }

  function boot() {
    appendLine("[boot] Kunal AI Command Lab initialized...");
    appendLine("[hint] Type 'help' to explore your portfolio intelligence.");
    appendLine("");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const raw = input.value.trim();
    if (!raw) return;

    const command = raw.toLowerCase();
    appendLine(`$ ${raw}`);

    if (command === "clear") {
      output.textContent = "";
      boot();
      input.value = "";
      return;
    }

    if (commands[command]) {
      appendLine(commands[command]);
    } else {
      appendLine("Unknown command. Type 'help'.");
    }

    appendLine("");
    input.value = "";
  });

  boot();
})();
