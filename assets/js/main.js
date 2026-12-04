document.addEventListener('DOMContentLoaded', function () {
  // Mode lecture clair (préférence mémorisée quand le navigateur le permet)
  var root = document.documentElement;
  // Le réglage voyage aussi dans l'adresse des liens internes : il survit ainsi même quand
  // le navigateur ne garde rien en mémoire entre deux pages (aperçus intégrés, navigation privée).
  function tagLinks(light) {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!h || /^(https?:|mailto:|tel:|#|javascript:)/i.test(h) || /\.(docx|pdf|zip)(\?|#|$)/i.test(h)) return;
      var hash = '', i = h.indexOf('#');
      if (i > -1) { hash = h.slice(i); h = h.slice(0, i); }
      h = h.replace(/([?&])theme=(light|dark)&?/, '$1').replace(/[?&]$/, '');
      if (light) { h += (h.indexOf('?') > -1 ? '&' : '?') + 'theme=light'; }
      a.setAttribute('href', h + hash);
    });
  }
  function syncToggles() {
    var light = root.getAttribute('data-theme') === 'light';
    tagLinks(light);
    document.querySelectorAll('.theme-toggle').forEach(function (b) {
      b.setAttribute('aria-pressed', light ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.theme-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var light = root.getAttribute('data-theme') === 'light';
      if (light) { root.removeAttribute('data-theme'); } else { root.setAttribute('data-theme', 'light'); }
      var value = light ? 'dark' : 'light';
      try { localStorage.setItem('pvb-theme', value); } catch (e) {}
      // Solution de secours quand le stockage du navigateur est bloqué (aperçus intégrés, navigation privée)
      try { if (!window.name || /^pvb-theme=/.test(window.name)) { window.name = 'pvb-theme=' + value; } } catch (e) {}
      syncToggles();
    });
  });
  syncToggles();
});

document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  function setOpen(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  toggle.addEventListener('click', function () {
    setOpen(!links.classList.contains('open'));
  });

  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });

  // Escape closes the menu and returns focus to the button
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && links.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Leaving the mobile breakpoint: make sure the menu is reset
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1420) setOpen(false);
  });
});


// Bouton « Copier l'adresse » : utile quand le lien mailto: n'ouvre aucune messagerie
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    var original = btn.textContent;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      function ok() {
        btn.textContent = btn.getAttribute('data-done');
        setTimeout(function () { btn.textContent = original; }, 2200);
      }
      function fallback() {
        var t = document.createElement('textarea');
        t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); ok(); } catch (e) {}
        document.body.removeChild(t);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(ok, fallback);
      } else { fallback(); }
    });
  });
});
