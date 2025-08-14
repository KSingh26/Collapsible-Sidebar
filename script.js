const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');
const overlay = document.getElementById('sidebarOverlay');

// Function to toggle sidebar open/closed
function toggleSidebar() {
  const closed = sidebar.classList.toggle('closed');
  if (window.innerWidth <= 850) {
    sidebar.classList.toggle('open');
    overlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
  }
}

// Open on mobile when toggle is clicked
toggleBtn.addEventListener('click', () => {
  if (window.innerWidth <= 850) {
    sidebar.classList.add('open');
    overlay.style.display = 'block';
  } else {
    sidebar.classList.toggle('closed');
  }
});

// Close with overlay on mobile
overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.style.display = 'none';
});

// Keyboard accessibility: ESC to close in mobile
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sidebar.classList.contains('open')) {
    sidebar.classList.remove('open');
    overlay.style.display = 'none';
  }
});
