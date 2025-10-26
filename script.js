// ===== Mobile Menu =====
const toggle = document.getElementById('menu-toggle');
const navMenu = document.querySelector('nav ul');
toggle.addEventListener('click', () => navMenu.classList.toggle('active'));

// ===== Fetch and Render Data =====
async function loadData() {
  try {
    const res = await fetch('data.json');
    const data = await res.json();
    renderAbout(data.about);
    renderWork(data.work);
    renderEducation(data.education);
    renderSkills(data.skills);
    renderCertifications(data.certifications);
    renderRepos(data.repositories);
  } catch (error) {
    console.error("Error loading data:", error);
  }
}

function renderAbout(about) {
  document.getElementById('about').innerHTML = `
    <div class="profile-image animate-left">
      <img src="${about.image}" alt="${about.name}">
    </div>
    <div class="profile-info animate-right delay-1">
      <h1>${about.name}</h1>
      <p>${about.bio}</p>
    </div>
  `;
}

function renderWork(work) {
  const container = document.getElementById('work');
  container.innerHTML = `<h2 class="section-title animate-up">Work History</h2>` +
    work.map(job => `
      <div class="work-card animate-left">
        <h3>${job.title}</h3>
        <span>${job.date}</span>
        <p>${job.description}</p>
      </div>
    `).join('');
}

function renderEducation(education) {
  const container = document.getElementById('education');
  container.innerHTML = `<h2 class="section-title animate-up">Education</h2>` +
    education.map(edu => `
      <div class="edu-card animate-right">
        <h3>${edu.degree}</h3>
        <span>${edu.school} | ${edu.year}</span>
        <p>${edu.details}</p>
      </div>
    `).join('');
}

function renderSkills(skills) {
  const container = document.getElementById('skills');
  container.innerHTML = `<h2 class="section-title animate-up">Skills & Tools</h2>
    <div class="skill-cards">
      ${skills.map(skill => `
        <div class="skill-card animate-left">
          <h3>${skill.name}</h3>
          <p>${skill.tools}</p>
          <div class="progress-bar"><span style="--progress-width:${skill.level}" data-width="${skill.level}"></span></div>
        </div>`).join('')}
    </div>`;
}

function renderCertifications(certs) {
  document.getElementById('certifications').innerHTML = `
    <h2 class="section-title animate-up">Certifications</h2>
    <ul class="cert-list animate-left">
      ${certs.map(cert => `<li>${cert}</li>`).join('')}
    </ul>
  `;
}

function renderRepos(repos) {
  document.getElementById('repositories').innerHTML = `
    <h2 class="section-title animate-up">My GitHub Repositories</h2>
    <div class="repo-cards">
      ${repos.map(repo => `
        <div class="repo-card">
          <h3>${repo.name}</h3>
          <p>${repo.description}</p>
          <a href="${repo.url}" target="_blank">View Repo</a>
        </div>
      `).join('')}
    </div>
  `;
}

// ===== Animate Skill Bars =====
function animateBars() {
  const skillBars = document.querySelectorAll('.progress-bar span');
  skillBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) bar.style.width = bar.dataset.width;
  });
}
window.addEventListener('scroll', animateBars);

// ===== Initialize =====
loadData().then(animateBars);
