// Mobile navigation, project filtering, lightbox and scroll reveal.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}));

const cards = [...document.querySelectorAll('.work-card')];
const filterButtons = [...document.querySelectorAll('.filter-btn')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  cards.forEach(card => {
    const matches = filter === 'all' || card.dataset.category === filter;
    card.classList.toggle('hidden', !matches);
  });
}));

const modal = document.querySelector('.project-modal');
const modalImage = modal.querySelector('img');
const modalType = modal.querySelector('.modal-caption span');
const modalTitle = modal.querySelector('.modal-caption strong');
let currentProject = 0;
const visibleCards = () => cards.filter(card => !card.classList.contains('hidden'));
function showProject(index) {
  const list = visibleCards();
  if (!list.length) return;
  currentProject = (index + list.length) % list.length;
  const card = list[currentProject];
  const image = card.querySelector('img');
  modalImage.src = image.src;
  modalImage.alt = image.alt;
  modalTitle.textContent = card.querySelector('h3').textContent;
  modalType.textContent = card.querySelector('.work-type').textContent;
}
function openProject(card) {
  currentProject = visibleCards().indexOf(card);
  showProject(currentProject);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal-close').focus();
}
function closeProject() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
cards.forEach(card => {
  card.addEventListener('click', () => openProject(card));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProject(card);
    }
  });
});
modal.querySelector('.modal-close').addEventListener('click', closeProject);
modal.querySelector('.modal-prev').addEventListener('click', () => showProject(currentProject - 1));
modal.querySelector('.modal-next').addEventListener('click', () => showProject(currentProject + 1));
modal.addEventListener('click', event => { if (event.target === modal) closeProject(); });
document.addEventListener('keydown', event => {
  if (!modal.classList.contains('open')) return;
  if (event.key === 'Escape') closeProject();
  if (event.key === 'ArrowLeft') showProject(currentProject - 1);
  if (event.key === 'ArrowRight') showProject(currentProject + 1);
});

// Reveal elements as they enter the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
