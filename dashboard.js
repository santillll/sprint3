// Dashboard Admin JavaScript

// Sidebar toggle (mobile)
const sidebar = document.querySelector('.sidebar');
const toggleBtn = document.getElementById('toggleSidebar');

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
}

// Ativar link atual da sidebar
const links = document.querySelectorAll('.sidebar nav ul li a');
links.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add('active');
  }
});

// Modo escuro
const darkToggle = document.getElementById('darkMode');
if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  });
}

// Manter modo escuro salvo
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}

// Pequena animação nos cards
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = "scale(1.03)";
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = "scale(1)";
  });
});