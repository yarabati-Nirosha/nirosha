// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
navToggle.addEventListener('click', ()=>{
  document.documentElement.classList.toggle('nav-open');
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form handler (placeholder)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = new FormData(form);
  // Here you would send `data` to your backend or API
  status.textContent = 'Thanks — message queued (demo).';
  form.reset();
});
