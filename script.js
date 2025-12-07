// script.js
document.addEventListener('DOMContentLoaded', function () {
  // year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  navToggle && navToggle.addEventListener('click', () => {
    const expanded = nav.style.display === 'flex';
    nav.style.display = expanded ? '' : 'flex';
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1 && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile nav
        if (window.innerWidth < 900) nav.style.display = '';
      }
    });
  });

  // Project modal logic
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.querySelector('.modal-close');

  function openProject(data) {
    modal.setAttribute('aria-hidden', 'false');
    modalBody.innerHTML = `
      <h2>${escapeHtml(data.title)}</h2>
      <p class="muted">${escapeHtml(data.role)} — Tech: ${data.tech.join(' • ')}</p>
      <p>${escapeHtml(data.description)}</p>
      <h4>Features</h4>
      <ul>${data.features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
      <div style="margin-top:1rem">
        <a class="btn" href="${data.demo}" target="_blank">Live Demo</a>
        <a class="btn btn-outline" href="${data.repo}" target="_blank">GitHub Repo</a>
      </div>
    `;
  }

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const raw = card.getAttribute('data-project');
      try {
        const data = JSON.parse(raw);
        openProject(data);
      } catch (e) {
        console.error('invalid project data', e);
      }
    });
  });

  modalClose.addEventListener('click', () => {
    modal.setAttribute('aria-hidden', 'true');
  });
  modal.addEventListener('click', (ev) => {
    if (ev.target === modal) modal.setAttribute('aria-hidden', 'true');
  });

  document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  navToggle && navToggle.addEventListener('click', () => {
    const expanded = nav.style.display === 'flex';
    nav.style.display = expanded ? '' : 'flex';
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1 && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.innerWidth < 900) nav.style.display = '';
      }
    });
  });

  // Contact Form — Web3Forms
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.style.color = "var(--muted)";
    status.textContent = "Please wait...";
    const formData = new FormData(form);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        status.style.color = "lightgreen";
        status.textContent = "✓ Message Sent Successfully!";
        form.reset();
      } else {
        status.style.color = "red";
        status.textContent = "❌ Error: " + data.message;
      }
    } catch (err) {
      status.style.color = "red";
      status.textContent = "❌ Network Error: " + err.message;
    }
  });

  // Resume button
  document.getElementById('btn-resume').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = 'assets/prashanthvishwanadhula.pdf';
    a.download = 'Prashanth_VPC_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  });
});


  /*
  // Contact form - simple client-side validation + faux send
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = 'Sending...';
    const formData = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };

    // Basic validation
    if (!formData.name || !validateEmail(formData.email) || !formData.message) {
      status.textContent = 'Please complete all fields with a valid email.';
      return;
    }

    // Simulate sending (replace this with your API call)
    setTimeout(() => {
      status.textContent = 'Message sent! I will reply within 2 business days.';
      form.reset();
    }, 900);
  });

  // resume button (forces download if file exists)
  document.getElementById('btn-resume').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = 'assets/resume.pdf';
    a.download = 'Prashanth_VPC_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }); */

  // helpers
  function validateEmail(email) {
    // simple regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }
});
