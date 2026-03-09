/* ============================================
   SHRI KRISHNA DENTAL CARE — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // 1. STICKY HEADER
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    window.addEventListener('scroll', () => {
      siteHeader.classList.toggle('sticky', window.scrollY > 80);
    });
  }

  // 2. MOBILE NAV TOGGLE
  const burger = document.querySelector('.burger');
  const navMenu = document.querySelector('.nav-menu');
  if (burger && navMenu) {
    burger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      burger.classList.toggle('active');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        burger.classList.remove('active');
      });
    });
  }

  // 3. SMOOTH SCROLL (for same-page anchors)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 4. FAQ ACCORDION
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const wasActive = item.classList.contains('active');
      // Close all other items within same container
      item.closest('.faq-list, .faq-section, section')
        ?.querySelectorAll('.faq-item.active')
        .forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });

  // 5. COUNTER ANIMATION
  function animateCounter(el, target, duration = 2000) {
    let start = null;
    const suffix = el.dataset.suffix || '';
    const step = timestamp => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = progress * (2 - progress); // ease-out
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target, parseInt(e.target.dataset.target));
        counterObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => {
    counterObserver.observe(el);
  });

  // 6. SCROLL FADE-IN
  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        fadeObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in-up').forEach(el => {
    fadeObserver.observe(el);
  });

  // 7. ACTIVE NAV LINK
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // 8. FAQ SEARCH FILTER (faq.html)
  const searchInput = document.getElementById('faq-search');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      const query = e.target.value.toLowerCase();
      document.querySelectorAll('.faq-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? 'block' : 'none';
      });
      // Also show/hide category headings
      document.querySelectorAll('.faq-category').forEach(cat => {
        const nextItems = [];
        let sibling = cat.nextElementSibling;
        while (sibling && !sibling.classList.contains('faq-category')) {
          if (sibling.classList.contains('faq-item')) {
            nextItems.push(sibling);
          }
          sibling = sibling.nextElementSibling;
        }
        const anyVisible = nextItems.some(item => item.style.display !== 'none');
        cat.style.display = anyVisible || !query ? 'block' : 'none';
      });
    });
  }

  // 9. FAQ FILTER BUTTONS (faq.html)
  document.querySelectorAll('.faq-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      document.querySelectorAll('.faq-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      document.querySelectorAll('.faq-item').forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
      // Show/hide categories
      document.querySelectorAll('.faq-category').forEach(cat => {
        if (filter === 'all' || cat.dataset.category === filter) {
          cat.style.display = 'block';
        } else {
          cat.style.display = 'none';
        }
      });
    });
  });

  // 10. RATING BAR ANIMATION (testimonials.html)
  const ratingBars = document.querySelectorAll('.rating-bar-fill');
  if (ratingBars.length) {
    const barObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const bar = e.target;
          bar.style.width = bar.dataset.width;
          barObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });
    ratingBars.forEach(bar => barObserver.observe(bar));
  }

  // 11. CONTACT FORM VALIDATION
  const contactForm = document.getElementById('appointment-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      // Simple validation feedback
      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const phone = formData.get('phone');
      if (!name || !phone) {
        alert('Please fill in your name and phone number.');
        return;
      }
      alert('Thank you! Your appointment request has been submitted. Dr. Mishra\'s team will contact you shortly.');
      contactForm.reset();
    });
  }

});
