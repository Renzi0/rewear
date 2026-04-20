// WEARIX — ReWear-inspired static site interactions
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle && navMenu) {
  mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-open');
    mobileMenuToggle.classList.toggle('is-active');
  });
}

const filterTabs = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card');
const blogCards = document.querySelectorAll('.blog-card');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const category = tab.getAttribute('data-category');

    productCards.forEach(card => {
      const match = category === 'all' || card.getAttribute('data-category') === category;
      card.style.display = match ? 'block' : 'none';
    });

    blogCards.forEach(card => {
      const match = category === 'all' || card.getAttribute('data-category') === category;
      card.style.display = match ? 'block' : 'none';
    });
  });
});

const wishlistButtons = document.querySelectorAll('.wishlist-btn');
let wishlist = JSON.parse(localStorage.getItem('wearix-wishlist')) || [];

wishlistButtons.forEach(btn => {
  const productCard = btn.closest('.product-card');
  if (!productCard) return;
  const productName = productCard.querySelector('.product-name')?.textContent?.trim();
  if (!productName) return;
  if (wishlist.includes(productName)) {
    btn.textContent = '♥';
    btn.style.color = '#8e1f1f';
  }
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const active = btn.textContent === '♥';
    if (active) {
      btn.textContent = '♡';
      btn.style.color = '';
      wishlist = wishlist.filter(item => item !== productName);
    } else {
      btn.textContent = '♥';
      btn.style.color = '#8e1f1f';
      if (!wishlist.includes(productName)) wishlist.push(productName);
    }
    localStorage.setItem('wearix-wishlist', JSON.stringify(wishlist));
  });
});

// Newsletter button handling (works with div-based markup)
document.querySelectorAll('.newsletter-form').forEach(formWrap => {
  const input = formWrap.querySelector('.newsletter-input');
  const button = formWrap.querySelector('button');
  if (!input || !button) return;
  const submit = () => {
    const email = input.value.trim();
    if (!email) return input.focus();
    alert(`Thank you for subscribing. We'll send updates to ${email}.`);
    input.value = '';
  };
  button.addEventListener('click', submit);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    }
  });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const firstName = document.getElementById('firstName')?.value || 'there';
    const email = document.getElementById('email')?.value || 'your email';
    alert(`Thank you, ${firstName}! We've received your message and will reply to ${email} soon.`);
    contactForm.reset();
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting || entry.target.classList.contains('animated')) return;
    const statNumber = entry.target.querySelector('.stat-number');
    if (!statNumber) return;
    const original = statNumber.dataset.original || statNumber.textContent.trim();
    statNumber.dataset.original = original;
    const isK = original.includes('K');
    const isPercent = original.includes('%');
    let end = isK ? parseFloat(original) * 1000 : parseInt(original, 10);
    let startTs = null;
    const step = ts => {
      if (!startTs) startTs = ts;
      const progress = Math.min((ts - startTs) / 1600, 1);
      const value = Math.floor(progress * end);
      statNumber.textContent = isK ? `${(value / 1000).toFixed(1)}K+` : (isPercent ? `${value}%` : `${value}`);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    entry.target.classList.add('animated');
  });
}, { threshold: 0.35 });

document.querySelectorAll('.stat-card').forEach(card => observer.observe(card));

document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', e => {
    if (e.target.classList.contains('wishlist-btn')) return;
    const productName = card.querySelector('.product-name')?.textContent?.trim();
    if (productName) alert(`Preview: ${productName}`);
  });
});

document.querySelectorAll('.blog-card').forEach(card => {
  card.addEventListener('click', () => {
    const title = card.querySelector('.blog-title')?.textContent?.trim();
    if (title) alert(`Opening article preview: ${title}`);
  });
});
