const skills = [
  "C Programming",
  "Java",
  "Python",
  "Spring Boot",
  "HTML",
  "CSS",
  "JavaScript",
  "Bootstrap",
  "SQL",
  "CGI",
];

const projects = [
  {
    title: "ATM Management System",
    desc: "Interactive banking system using HTML, CSS, JavaScript and C CGI backend integration.",
    tech: "C • HTML • CSS • JavaScript • CGI",
  },
  {
    title: "Employee Management System",
    desc: "Spring Boot application with full CRUD operations and SQL database integration.",
    tech: "Spring Boot • Java • SQL",
  },
  {
    title: "Student Report Generator",
    desc: "Python OOP-based system for generating smart report cards and managing academic records.",
    tech: "Python • OOP",
  },
];

const skillsContainer = document.getElementById("skillsContainer");

skills.forEach((skill) => {
  const div = document.createElement("div");

  div.className = "skill-card";
  div.innerText = skill;

  skillsContainer.appendChild(div);
});

const projectsContainer = document.getElementById("projectsContainer");

projects.forEach((project) => {
  const card = document.createElement("div");

  card.className = "project-card";

  card.innerHTML = `
    <div class="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-2xl mb-6">
      🚀
    </div>

    <h3 class="text-2xl font-bold mb-4">
      ${project.title}
    </h3>

    <p class="text-gray-300 leading-relaxed">
      ${project.desc}
    </p>

    <div class="mt-6 text-sm text-cyan-300 tracking-wide uppercase">
      ${project.tech}
    </div>
  `;

  projectsContainer.appendChild(card);
});

// Lightbox
function openLightbox(src) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  img.src = src;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});