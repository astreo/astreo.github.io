(function () {
  'use strict';

  // ----- Current year in footer -----
  var yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ----- Theme toggle (dark / light) -----
  var themeToggle = document.getElementById('themeToggle');
  var html = document.documentElement;

  function getStoredTheme() {
    return localStorage.getItem('portfolio-theme') || 'light';
  }

  function setTheme(theme) {
    if (theme === 'dark') {
      html.setAttribute('data-theme', 'dark');
      if (themeToggle) themeToggle.setAttribute('aria-label', 'Switch to light mode');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      html.removeAttribute('data-theme');
      if (themeToggle) themeToggle.setAttribute('aria-label', 'Switch to dark mode');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }

  if (themeToggle) {
    setTheme(getStoredTheme());
    themeToggle.addEventListener('click', function () {
      var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  // ----- Contact button: smooth scroll (extra feedback) -----
  var contactBtn = document.getElementById('contactBtn');
  if (contactBtn) {
    contactBtn.addEventListener('click', function (e) {
      var target = document.getElementById('contact');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ----- Copy email button -----
  var copyEmailBtn = document.getElementById('copyEmailBtn');
  var email = 'rodrigo.astrada@gmail.com';

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyEmailBtn.textContent = 'Copied!';
          setTimeout(function () {
            copyEmailBtn.textContent = 'Copy email';
          }, 2000);
        }).catch(function () {
          fallbackCopyEmail();
        });
      } else {
        fallbackCopyEmail();
      }
    });
  }

  function fallbackCopyEmail() {
    var textarea = document.createElement('textarea');
    textarea.value = email;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      if (copyEmailBtn) {
        copyEmailBtn.textContent = 'Copied!';
        setTimeout(function () {
          copyEmailBtn.textContent = 'Copy email';
        }, 2000);
      }
    } catch (err) {
      window.location.href = 'mailto:' + email;
    }
    document.body.removeChild(textarea);
  }
})();
