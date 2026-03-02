// Simple interactivity for the portfolio
document.addEventListener('DOMContentLoaded', function(){
  // Set copyright year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu toggle
  const html = document.documentElement;
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if(menuToggle){
    menuToggle.addEventListener('click', () => {
      html.classList.toggle('nav-open');
      // simple aria toggle
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
    });
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const targetId = this.getAttribute('href').slice(1);
      if(!targetId) return;
      const target = document.getElementById(targetId);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close nav on small screens
        if(window.innerWidth <= 600){
          html.classList.remove('nav-open');
        }
      }
    })
  })

  // Simple contact form handler (no backend)
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name');
      // simple validation
      if(!name || name.toString().trim().length < 2){
        formMessage.textContent = 'Please enter your name.';
        formMessage.style.color = 'var(--accent-1)';
        return;
      }
      formMessage.style.color = 'var(--accent-2)';
      formMessage.textContent = 'Thanks! Your message has been noted (demo).';
      form.reset();
    })
  }

  // Trigger reveal animations with slight stagger
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  revealEls.forEach((el, idx) => {
    el.style.animationDelay = (idx * 120) + 'ms';
  })
  const revealGridEls = Array.from(document.querySelectorAll('.reveal-grid > *'));
  revealGridEls.forEach((el, idx) => el.style.animationDelay = (idx * 100) + 'ms');
});