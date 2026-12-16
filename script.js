// Updated code
'use strict';

// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Pinterest-inspired topic filters and live search for the idea board.
const ideaCards = [...document.querySelectorAll('.idea-card')];
const programCards = [...document.querySelectorAll('.program-card')];
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const siteSearch = document.getElementById('siteSearch');
const emptyState = document.getElementById('emptyState');
let activeFilter = 'all';

function filterIdeas() {
  const term = (siteSearch?.value || '').trim().toLowerCase();
  let visibleCount = 0;
  ideaCards.forEach((card) => {
    const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
    const searchText = `${card.dataset.search || ''} ${card.textContent || ''}`.toLowerCase();
    const searchMatch = !term || searchText.includes(term);
    const visible = categoryMatch && searchMatch;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  const visiblePrograms = programCards.filter((card) => {
    const programMatch = !term || card.textContent.toLowerCase().includes(term);
    card.hidden = !programMatch;
    return programMatch;
  }).length;
  if (emptyState) emptyState.hidden = visibleCount !== 0 || visiblePrograms !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'all';
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    filterIdeas();
  });
});
if (siteSearch) siteSearch.addEventListener('input', filterIdeas);

// Save buttons provide a lightweight Pinterest-style interaction.
const savedIdeas = new Set();
try {
  JSON.parse(localStorage.getItem('auCreativeTechSavedIdeas') || '[]').forEach((id) => savedIdeas.add(id));
} catch (error) {
  // Ignore invalid local saved-state data and keep the page usable.
}

ideaCards.forEach((card, index) => {
  const button = card.querySelector('.save-button');
  if (!button) return;
  const id = `idea-${index + 1}`;
  const applyState = () => {
    const saved = savedIdeas.has(id);
    button.setAttribute('aria-pressed', String(saved));
    button.innerHTML = saved ? '<span>♥</span> Saved' : '<span>♡</span> Save';
    button.setAttribute('aria-label', saved ? 'Remove saved idea' : 'Save this idea');
  };
  applyState();
  button.addEventListener('click', () => {
    if (savedIdeas.has(id)) savedIdeas.delete(id);
    else savedIdeas.add(id);
    try {
      localStorage.setItem('auCreativeTechSavedIdeas', JSON.stringify([...savedIdeas]));
    } catch (error) {
      // Saving is optional; the visual state still updates for this session.
    }
    applyState();
  });
});

// Program cards preselect the related program in the admission form.
const programSelect = document.getElementById('program');
document.querySelectorAll('[data-program]').forEach((link) => {
  link.addEventListener('click', () => {
    if (!programSelect) return;
    const target = link.dataset.program;
    const option = [...programSelect.options].find((item) => item.textContent.trim() === target);
    if (option) programSelect.value = option.value || option.textContent;
  });
});

// Admission inquiry validation. This is a front-end demonstration only.
const inquiryForm = document.getElementById('inquiryForm');
const formStatus = document.getElementById('formStatus');
if (inquiryForm && formStatus) {
  const fields = {
    fullName: document.getElementById('fullName'),
    email: document.getElementById('email'),
    mobile: document.getElementById('mobile'),
    program: document.getElementById('program'),
    message: document.getElementById('message')
  };
  const errors = {
    fullName: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    mobile: document.getElementById('mobileError'),
    program: document.getElementById('programError'),
    message: document.getElementById('messageError')
  };

  function setError(key, message) {
    if (fields[key]) fields[key].classList.toggle('invalid', Boolean(message));
    if (errors[key]) errors[key].textContent = message;
  }

  function validate() {
    const name = fields.fullName.value.trim();
    const email = fields.email.value.trim();
    const digits = fields.mobile.value.replace(/\D/g, '');
    const program = fields.program.value;
    const message = fields.message.value.trim();
    const results = {
      fullName: name.length >= 3 ? '' : 'Please enter your full name (at least 3 characters).',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : 'Please enter a valid email address.',
      mobile: digits.length >= 7 && digits.length <= 15 ? '' : 'Enter a valid mobile number (7–15 digits).',
      program: program ? '' : 'Please select an academic program.',
      message: message.length >= 10 ? '' : 'Please write at least 10 characters about your inquiry.'
    };
    let valid = true;
    Object.entries(results).forEach(([key, messageText]) => {
      setError(key, messageText);
      if (messageText) valid = false;
    });
    return valid;
  }

  Object.entries(fields).forEach(([key, field]) => {
    if (!field) return;
    ['input', 'change'].forEach((eventName) => {
      field.addEventListener(eventName, () => {
        setError(key, '');
        formStatus.textContent = '';
        formStatus.classList.remove('error');
      });
    });
  });

  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = '';
    formStatus.classList.remove('error');
    if (!validate()) {
      formStatus.textContent = 'Please review the highlighted fields.';
      formStatus.classList.add('error');
      inquiryForm.querySelector('.invalid')?.focus();
      return;
    }
    const firstName = fields.fullName.value.trim().split(/\s+/)[0];
    formStatus.textContent = `Thank you, ${firstName}. Your inquiry passed the project demo validation. No data was sent.`;
    inquiryForm.reset();
    Object.keys(fields).forEach((key) => setError(key, ''));
  });
}

// Footer year
const currentYear = document.getElementById('currentYear');
<<<<<<< HEAD
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
=======
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
>>>>>>> 3c9ed34babbeb356e489b5c572d54f35c42871be
