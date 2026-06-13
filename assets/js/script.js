document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Render Products Function
  const renderProducts = (products, containerSelector) => {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    
    container.innerHTML = '';
    
    if (products.length === 0) {
      container.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">Belum ada produk untuk kategori ini.</p>';
      return;
    }
    
    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-badge">${product.badge}</div>
        <div class="product-img-wrap">
          <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="product-info">
          <h3 class="product-title">${product.title}</h3>
          <div class="product-price">${product.price}</div>
          <a href="${product.link}" target="_blank" class="btn btn-primary product-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 11V7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7V11M5 11H19L20 21H4L5 11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Cek di TikTok
          </a>
        </div>
      `;
      container.appendChild(card);
    });
  };

  // Check which page we are on and render appropriate products
  const currentPath = window.location.pathname;
  const isIndex = currentPath.endsWith('index.html') || currentPath.endsWith('/');
  const isProduk = currentPath.endsWith('produk.html');
  const isKado = currentPath.endsWith('rekomendasi-kado-anak.html');
  const isMainan = currentPath.endsWith('inspirasi-mainan-anak.html');
  const isViral = currentPath.endsWith('produk-viral-anak.html');

  if (typeof productsData !== 'undefined') {
    if (isIndex || isProduk) {
      // Render all products
      renderProducts(productsData, '#all-products');
      
      // Filter logic
      const filterBtns = document.querySelectorAll('.filter-btn');
      filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          // Remove active class from all
          filterBtns.forEach(b => b.classList.remove('active'));
          // Add to current
          e.target.classList.add('active');
          
          const filter = e.target.getAttribute('data-filter');
          if (filter === 'all') {
            renderProducts(productsData, '#all-products');
          } else {
            const filtered = productsData.filter(p => p.category === filter || (filter === 'Viral' && p.isViral));
            renderProducts(filtered, '#all-products');
          }
        });
      });
    } else if (isKado) {
      renderProducts(productsData.filter(p => p.category === 'Kado Anak'), '#category-products');
    } else if (isMainan) {
      renderProducts(productsData.filter(p => p.category === 'Mainan Anak'), '#category-products');
    } else if (isViral) {
      renderProducts(productsData.filter(p => p.isViral), '#category-products');
    }
  }

  // Hero Slider logic
  const slides = document.querySelectorAll('.hero-slider .slide');
  if (slides.length > 0) {
    let currentSlide = 0;
    setInterval(() => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }, 5000); // Change slide every 5 seconds
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      // Close other open faqs
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
        }
      });
      // Toggle current
      item.classList.toggle('active');
    });
  });

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
    } else {
      navbar.style.background = 'rgba(255, 255, 255, 0.85)';
      navbar.style.boxShadow = 'none';
    }
  });
});
