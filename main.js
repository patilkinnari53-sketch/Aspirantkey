// ---------- LOAD HEADER & FOOTER ----------
async function loadComponent(id, url) {
  try {
    const res = await fetch(url);
    const html = await res.text();
    document.getElementById(id).innerHTML = html;
    initMobileMenu();
  } catch (e) {
    console.warn('Could not load', url);
  }
}

// ---------- MOBILE DROPDOWN ----------
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const dropdown = document.getElementById('mobileDropdown');
  if (!toggleBtn || !dropdown) return;

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('show');
  });

  document.addEventListener('click', (e) => {
    if (!toggleBtn.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove('show');
    }
  });
}

// ---------- BACK TO TOP ----------
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.remove('opacity-0', 'translate-y-4');
      btn.classList.add('opacity-100', 'translate-y-0');
    } else {
      btn.classList.remove('opacity-100', 'translate-y-0');
      btn.classList.add('opacity-0', 'translate-y-4');
    }
  });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ---------- PDF DOWNLOAD (roadmap only) ----------
function downloadPDF() {
  const element = document.getElementById('pdf-export-origin');
  if (!element) return;
  const clone = element.cloneNode(true);

  html2pdf().set({
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: 'upsc-roadmap.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, letterRendering: true, useCORS: true },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  }).from(clone).save();
}

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  loadComponent('header', 'components/header.html');
  loadComponent('footer', 'components/footer.html');
  initBackToTop();
});
