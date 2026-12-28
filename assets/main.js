document.documentElement.classList.add('js');

// Phone menu
const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
if (menu && nav) {
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.hidden = false;
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
}

// Services as tabs. Without JavaScript, every service is simply shown.
const list = document.querySelector('.tabs');
if (list) {
  const tabs = [...list.querySelectorAll('a')];
  const panels = tabs.map((t) => document.querySelector(t.getAttribute('href')));

  const select = (i, focus) => {
    tabs.forEach((t, n) => {
      t.setAttribute('aria-selected', String(n === i));
      t.tabIndex = n === i ? 0 : -1;
      panels[n].hidden = n !== i;
    });
    if (focus) tabs[i].focus();
  };

  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-orientation', 'vertical');
  tabs.forEach((t, i) => {
    t.id = 'tab-' + i;
    t.setAttribute('role', 'tab');
    t.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', t.id);
    t.addEventListener('click', (e) => { e.preventDefault(); select(i); });
    t.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (step) { e.preventDefault(); select((i + step + tabs.length) % tabs.length, true); }
      if (e.key === ' ') { e.preventDefault(); select(i); }
    });
  });
  select(Math.max(0, panels.findIndex((p) => '#' + p.id === location.hash)));
}

// Proposal form: opens WhatsApp or the visitor's email app. Nothing is stored here.
const form = document.getElementById('form');
if (form) {
  const status = document.getElementById('status');

  document.querySelectorAll('[data-service]').forEach((a) => {
    a.addEventListener('click', () => { form.elements.service.value = a.dataset.service; });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const required = [form.elements.name, form.elements.message];
    required.forEach((f) => f.setAttribute('aria-invalid', String(!f.value.trim())));
    const missing = required.find((f) => !f.value.trim());
    if (missing) {
      status.textContent = 'Please fill in your name and how we can help.';
      missing.focus();
      return;
    }

    const way = e.submitter ? e.submitter.value : 'whatsapp';
    const target = form.dataset[way];
    if (!target) {
      status.textContent = 'Our contact details have not been added yet. Please try again soon.';
      return;
    }

    const v = (name) => form.elements[name].value.trim();
    const lines = ['Name: ' + v('name')];
    if (v('company')) lines.push('Company: ' + v('company'));
    lines.push('Service: ' + v('service'), '', v('message'));
    const text = lines.join('\n');

    if (way === 'whatsapp') {
      window.open('https://wa.me/' + target + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      status.textContent = 'WhatsApp should now be open. Press send there to reach us.';
    } else {
      location.href = 'mailto:' + target + '?subject=' + encodeURIComponent('Proposal request: ' + v('service')) + '&body=' + encodeURIComponent(text);
      status.textContent = 'Your email app should now be open. Press send there to reach us.';
    }
  });
}
