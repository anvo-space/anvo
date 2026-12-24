const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
menuButton?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// Project content is intentionally editable. Add your real titles, categories and descriptions here.
const projects = {
  "project-01": { title: "Project title goes here", category: "COMMERCIAL EDITING / 2026", description: "Add a concise description of the brief, the creative approach and the final result.", role: "MY ROLE — VIDEO EDITING, STORY & POST-PRODUCTION" },
  "project-02": { title: "Project title goes here", category: "CINEMATIC EDITING / 2026", description: "Add a concise description of the project and what made the visual story distinct.", role: "MY ROLE — EDITING & COLOUR FINISH" },
  "project-03": { title: "Project title goes here", category: "SHORT-FORM CONTENT / 2026", description: "Add a short explanation of the content, intended audience and your contribution.", role: "MY ROLE — EDITING & MOTION" }
};
const modal = document.querySelector('#project-modal');
document.querySelectorAll('.project').forEach((card, index) => {
  card.addEventListener('click', event => {
    event.preventDefault();
    const data = projects[`project-0${index + 1}`];
    if (!data) return;
    document.querySelector('#modal-title').textContent = data.title;
    document.querySelector('#modal-category').textContent = data.category;
    document.querySelector('#modal-description').textContent = data.description;
    document.querySelector('#modal-role').textContent = data.role;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelector('.modal-close')?.addEventListener('click', closeModal);
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
