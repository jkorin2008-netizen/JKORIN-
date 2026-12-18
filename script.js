// J.Korin website interactions. Update the WhatsApp contact in this file before launch if needed.
const JKORIN_WHATSAPP_NUMBER = '919913816161'; // Public India sales contact shown on the current company website; confirm WhatsApp availability before launch.
const WHATSAPP_TEXT = 'Hello J.Korin team, I would like to enquire about your yarn products.';

const menuToggle = document.querySelector('.mobile-toggle');
const navMain = document.querySelector('.nav-main');
if (menuToggle && navMain) {
  menuToggle.addEventListener('click', () => {
    const open = navMain.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '×' : '☰';
  });
}

document.querySelectorAll('[data-whatsapp]').forEach(link => {
  link.href = `https://wa.me/${JKORIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
  link.target = '_blank'; link.rel = 'noopener';
});

const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-main a[data-page]').forEach(link => {
  if (link.dataset.page === current) link.classList.add('active');
});

const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
  }), {threshold: .08});
  revealEls.forEach(el => io.observe(el));
} else revealEls.forEach(el => el.classList.add('visible'));

const search = document.querySelector('#product-search');
const category = document.querySelector('#product-category');
const cards = [...document.querySelectorAll('[data-product-card]')];
const empty = document.querySelector('.empty-state');
function filterProducts(){
  if (!cards.length) return;
  const q = (search?.value || '').toLowerCase().trim();
  const c = category?.value || 'all'; let shown = 0;
  cards.forEach(card => {
    const text = (card.dataset.search || card.textContent).toLowerCase();
    const ok = text.includes(q) && (c === 'all' || card.dataset.category === c);
    card.style.display = ok ? '' : 'none'; if (ok) shown++;
  });
  if (empty) empty.style.display = shown ? 'none' : 'block';
}
search?.addEventListener('input', filterProducts); category?.addEventListener('change', filterProducts);

const productSelect = document.querySelector('#product-interest');
const params = new URLSearchParams(location.search);
if (productSelect && params.get('product')) productSelect.value = params.get('product');

// Prevent accidental repeated form submission while the browser posts the form.
document.querySelectorAll('form[data-submit-lock]').forEach(form => form.addEventListener('submit', () => {
  const btn = form.querySelector('button[type="submit"]'); if (btn) { btn.disabled = true; btn.textContent = 'Submitting…'; }
}));
