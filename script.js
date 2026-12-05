/* Amar Juice Centre - script.js
   The MENU data below is the single source of truth. Edit prices or items here only. */

// ---------- MENU DATA (copied from the printed menu) ----------
const MENU = [
  { id: 'south-swad', name: 'South Swad', items: [
    ['Steam Hot Idli', 90], ['Butter Idli', 115]] },
  { id: 'dosa', name: 'Dosa',
    note: 'Butter costs ₹25 extra and cheese costs ₹50 extra.', items: [
    ['Butter Sada Dosa', 115], ['Sada Dosa', 95], ['Masala Dosa', 110], ['Mysore Sada Dosa', 115],
    ['Mysore Masala Dosa', 130], ['Rava Sada Dosa', 120], ['Rava Masala Dosa', 140], ['Cheese Sada Dosa', 140],
    ['Onion Rava Sada', 125], ['Paper Sada Dosa', 220], ['Paper Masala Dosa', 250], ['Uttapam', 115],
    ['Onion Uttapam', 120], ['Onion Tomato Uttapam', 135], ['Tomato Omelette', 120]] },
  { id: 'special-dosa', name: 'Special Dosa', items: [
    ['Pav Bhaji Dosa', 160], ['Set Dosa', 130], ['Neer Dosa', 140], ['Palak Sada Dosa', 140],
    ['Palak Masala Dosa', 155], ['Amar Spl. Mix Uttappa', 240], ['Masala Uttappa', 135], ['Onion Rava Masala', 145]] },
  { id: 'frankie', name: 'Frankie', items: [
    ['Veg Frankie', 100], ['Cheese Frankie', 125], ['Paneer Frankie', 135], ['Paneer Cheese Mix', 150]] },
  { id: 'pizza', name: 'Pizza', items: [
    ['Veg. Cheese Pizza', 205], ['Jain Pizza', 205], ['Only Cheese Pizza', 215], ['Mushroom Pizza', 240], ['Spl. Amar Pizza', 240]] },
  { id: 'pav-bhaji', name: 'Pav Bhaji', items: [
    ['Pav Bhaji', 170], ['Jain Pav Bhaji', 180], ['Only Bhaji', 140], ['Fry Pav Bhaji', 185], ['Cheese Pav Bhaji', 210],
    ["Amar's Spl. Pav Bhaji (Cheese Dry Fruit)", 230], ['Tomato Pav Bhaji', 210], ['Tomato Cheese Pav Bhaji', 250],
    ['Jain Cheese Pav Bhaji', 220], ['Extra Pav (Single)', 17], ['Chatni Masala Pav (2 Pcs.)', 90],
    ['Chatni Cheese Masala Pav', 135], ['Sada Pav Without Butter', 8], ['Papad', 18], ['Spl. Masala Pav', 120],
    ['Spl. Tawa Pulav', 195], ['Spl. Cheese Tawa Pulav', 245], ['Spl. Pav Sandwich', 140], ['Spl. Cheese Masala Pav', 160]] },
  { id: 'special-snacks', name: 'Special Snacks', items: [
    ['Burger', 95], ['Cheese Burger', 135], ['Hot Dog', 110], ['Cheese Hot Dog', 140],
    ['Only Cheese Roll', 150], ['Garlic Cheese Roll', 185], ['Garlic Roll', 120]] },
  { id: 'sandwich', name: 'Sandwich', items: [
    ['Veg Sandwich', 75], ['Veg Cheese Sandwich', 120], ['Chatni Sandwich', 65], ['Bread Butter', 60],
    ['Bread Butter Jam', 80], ['Bread Toast Jam', 85], ['Butter Toast', 65], ['Russian Sandwich', 230],
    ['Club Sandwich', 210], ['7-in-1 Sandwich', 240]] }
];

// Specialities: [item name exactly as in MENU, short description]. Prices are looked up from MENU.
const SPECIALS = [
  ['Pav Bhaji', 'The classic Mumbai plate, served with pav.', 'assets/images/hero-pav-bhaji.jpg'],
  ["Amar's Spl. Pav Bhaji (Cheese Dry Fruit)", 'Our special version, listed as Cheese Dry Fruit.'],
  ['Cheese Pav Bhaji', 'Pav bhaji topped with cheese.'],
  ['Spl. Masala Pav', 'A house special from the pav section.'],
  ['Spl. Tawa Pulav', 'Tawa pulav, our special style.'],
  ['Spl. Cheese Tawa Pulav', 'The special tawa pulav, with cheese.'],
  ['Pav Bhaji Dosa', 'South Indian dosa meets Mumbai pav bhaji.', 'assets/images/dosa.jpg'],
  ['Spl. Amar Pizza', 'Our special pizza, at the top of the pizza list.']
];
const FEATURED = SPECIALS.map(s => s[0]);

const $ = (s, r = document) => r.querySelector(s);
const rupee = n => '₹' + n;
const priceOf = name => { for (const c of MENU) for (const i of c.items) if (i[0] === name) return i[1]; return null; };
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- MENU RENDERING ----------
const tabs = $('#menuTabs'), panel = $('#menuPanel'), search = $('#menuSearch'), clearBtn = $('#clearSearch');
let activeId = 'pav-bhaji';

function itemHTML([name, price]) {
  const feat = FEATURED.includes(name);
  return `<div class="item${feat ? ' featured' : ''}"><span class="item-name">${esc(name)}${feat ? '<span class="badge">Popular</span>' : ''}</span><span class="price">${rupee(price)}</span></div>`;
}

function renderTabs() {
  tabs.innerHTML = '';
  MENU.forEach(c => {
    const b = el('button', 'tab', c.name);
    b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.id = c.id;
    b.setAttribute('aria-selected', c.id === activeId && !search.value.trim());
    b.addEventListener('click', () => { search.value = ''; clearBtn.hidden = true; activeId = c.id; renderTabs(); renderPanel(); });
    tabs.appendChild(b);
  });
}

function renderPanel() {
  const q = search.value.trim().toLowerCase();
  if (q) {
    // Search across every category
    let html = '', count = 0;
    MENU.forEach(c => {
      const hits = c.items.filter(i => i[0].toLowerCase().includes(q));
      if (hits.length) { count += hits.length; html += `<h3 class="cat-title">${c.name}</h3><div class="items">${hits.map(itemHTML).join('')}</div>`; }
    });
    panel.innerHTML = count ? `<p class="muted">${count} result${count > 1 ? 's' : ''} for “${esc(search.value.trim())}”</p>${html}`
      : `<div class="empty"><strong>No dishes found for “${esc(search.value.trim())}”.</strong><br>Try a shorter word, or choose a category above.</div>`;
    return;
  }
  const c = MENU.find(m => m.id === activeId);
  let html = `<h3 class="cat-title">${c.name} <span class="muted">(${c.items.length} items)</span></h3>`;
  if (c.note) html += `<p class="cat-note">${esc(c.note)}</p>`;
  html += `<div class="items">${c.items.map(itemHTML).join('')}</div>`;
  panel.innerHTML = html;
  panel.style.animation = 'none'; panel.offsetHeight; panel.style.animation = '';
}

search.addEventListener('input', () => { clearBtn.hidden = !search.value; renderTabs(); renderPanel(); });
clearBtn.addEventListener('click', () => { search.value = ''; clearBtn.hidden = true; renderTabs(); renderPanel(); search.focus(); });

// ---------- SPECIALITIES ----------
function renderSpecials() {
  const grid = $('#specGrid');
  SPECIALS.forEach(([name, desc, img], idx) => {
    const price = priceOf(name);
    if (price === null) return; // safety: never show an item that is not on the menu
    const card = el('article', 'spec reveal' + (img ? (idx === 0 ? ' photo' : ' photo alt') : ''));
    const body = `<h3>${esc(name)}</h3><p>${esc(desc)}</p><span class="price">${rupee(price)}</span>`;
    card.innerHTML = img
      ? `<img src="${img}" width="600" height="450" loading="lazy" alt="${esc(name)} (illustrative photo)"><div class="body">${body}</div>`
      : body;
    grid.appendChild(card);
  });
}

// ---------- NAVIGATION ----------
const toggle = $('#navToggle'), nav = $('#siteNav');
function setNav(open) { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
toggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setNav(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });

// Highlight current section link
const links = [...nav.querySelectorAll('a:not(.btn)')];
const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id)); });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => sectionObs.observe(s));

// ---------- BACK TO TOP ----------
const toTop = $('#toTop');
window.addEventListener('scroll', () => { toTop.hidden = window.scrollY < 600; }, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

// ---------- SCROLL REVEAL ----------
function observeReveals() {
  if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(e => e.classList.add('in')); return; }
  const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(e => o.observe(e));
}

// ---------- GALLERY LIGHTBOX ----------
const lb = $('#lightbox'), lbImg = $('#lbImg');
document.querySelectorAll('.g-item[data-full]').forEach(b => b.addEventListener('click', () => {
  lbImg.src = b.dataset.full; lbImg.alt = b.dataset.alt; lb.showModal();
}));
$('#lbClose').addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

// ---------- CONTACT FORM ----------
const WHATSAPP = '918097160889', EMAIL = 'amarjuicecentre1@gmail.com';
const form = $('#enquiryForm'), status = $('#formStatus');

function validate() {
  const f = form.elements;
  const rules = [
    ['name', 'eName', v => v.trim().length >= 2, 'Please enter your name.'],
    ['phone', 'ePhone', v => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^(\+?91)/, '$1')), 'Enter a valid 10-digit Indian mobile number.'],
    ['email', 'eEmail', v => v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address or leave this blank.'],
    ['message', 'eMsg', v => v.trim().length >= 5, 'Please write a short message.']
  ];
  let ok = true;
  rules.forEach(([field, errId, test, msg]) => {
    const good = test(f[field].value);
    $('#' + errId).textContent = good ? '' : msg;
    f[field].classList.toggle('invalid', !good);
    f[field].setAttribute('aria-invalid', !good);
    if (!good) ok = false;
  });
  return ok;
}
const buildText = () => {
  const f = form.elements;
  return `Hello Amar Juice Centre,\n${f.message.value.trim()}\n\nName: ${f.name.value.trim()}\nPhone: ${f.phone.value.trim()}` + (f.email.value.trim() ? `\nEmail: ${f.email.value.trim()}` : '');
};
form.addEventListener('submit', e => {
  e.preventDefault(); status.textContent = '';
  if (!validate()) { status.textContent = 'Please fix the highlighted fields.'; return; }
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildText())}`, '_blank', 'noopener');
  status.textContent = 'WhatsApp has opened with your message. Press send there to deliver it.';
});
$('#emailBtn').addEventListener('click', () => {
  status.textContent = '';
  if (!validate()) { status.textContent = 'Please fix the highlighted fields.'; return; }
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(buildText())}`;
  status.textContent = 'Your email app should open. Press send there to deliver your message.';
});

// ---------- INIT ----------
$('#year').textContent = new Date().getFullYear();
renderTabs(); renderPanel(); renderSpecials(); observeReveals();
