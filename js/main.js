(function () {
  'use strict';

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Current year in the footer
  var year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // Shop filter
  var filters = document.querySelectorAll('.filter');
  var products = document.querySelectorAll('.product');
  function applyFilter(name) {
    filters.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === name));
    });
    products.forEach(function (p) {
      p.hidden = !(name === 'all' || p.getAttribute('data-category') === name);
    });
  }
  if (filters.length) {
    filters.forEach(function (b) {
      b.addEventListener('click', function () {
        applyFilter(b.getAttribute('data-filter'));
      });
    });
    var wanted = window.location.hash.replace('#', '');
    if (['lawn', 'kurtas', 'abayas'].indexOf(wanted) !== -1) {
      applyFilter(wanted);
    }
  }

  // Contact form
  var form = document.getElementById('contact-form');
  if (!form) {
    return;
  }
  var status = document.getElementById('form-status');
  function setStatus(message, kind) {
    status.textContent = message;
    status.className = 'form__status' + (kind ? ' is-' + kind : '');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var data = new FormData(form);
    var message = [
      'Hello Deepak Fashion,',
      'Name: ' + data.get('name'),
      data.get('phone') ? 'Phone: ' + data.get('phone') : '',
      data.get('subject') ? 'Item or subject: ' + data.get('subject') : '',
      'Message: ' + data.get('message')
    ].filter(Boolean).join('\n');

    window.open(
      'https://wa.me/923492226188?text=' + encodeURIComponent(message),
      '_blank',
      'noopener,noreferrer'
    );
    setStatus('WhatsApp should open in a new tab. If it does not, use the direct WhatsApp link on this page.', '');
  });
})();
