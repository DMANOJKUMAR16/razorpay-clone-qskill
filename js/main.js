/* =============================================
   RAZORPAY LANDING PAGE CLONE - main.js
   Author: MANOJ KUMAR DEEKONDA
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAVBAR SCROLL EFFECT ---- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- HAMBURGER MENU ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close on link click (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ---- SMOOTH SCROLL FOR ANCHOR LINKS ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });

  /* ---- CHECKOUT TABS ---- */
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  /* ---- INTERSECTION OBSERVER — FADE IN SECTIONS ---- */
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply fade-in to key elements
  const fadeTargets = document.querySelectorAll(
    '.product-card, .mode-card, .testimonial-card, .pricing-card, .hf-item, .number-item, .integration-badge'
  );

  fadeTargets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    fadeObserver.observe(el);
  });

  /* ---- NUMBERS COUNTER ANIMATION ---- */
  const numberItems = document.querySelectorAll('.number-value');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counterObserver.unobserve(entry.target);
        // Just add a scale-up animation — values are already set
        entry.target.style.animation = 'countUp 0.6s ease forwards';
      }
    });
  }, { threshold: 0.5 });

  numberItems.forEach(el => counterObserver.observe(el));

  // Add keyframe for countUp via style element
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    @keyframes countUp {
      from { transform: scale(0.7); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
  `;
  document.head.appendChild(styleEl);

  /* ---- HERO CHART BAR ANIMATION ---- */
  const bars = document.querySelectorAll('.chart-bars .bar');
  bars.forEach((bar, i) => {
    const targetHeight = bar.style.height;
    bar.style.height = '0%';
    bar.style.transition = `height 0.6s ease ${0.1 + i * 0.08}s`;
    requestAnimationFrame(() => {
      setTimeout(() => { bar.style.height = targetHeight; }, 200);
    });
  });

  /* ---- PAYTABS: Pulse animation on checkout ---- */
  const checkoutPayBtn = document.querySelector('.checkout-pay-btn');
  if (checkoutPayBtn) {
    checkoutPayBtn.addEventListener('mouseenter', () => {
      checkoutPayBtn.textContent = 'Proceeding... ✓';
    });
    checkoutPayBtn.addEventListener('mouseleave', () => {
      checkoutPayBtn.textContent = 'Pay ₹349.00 →';
    });
  }

  /* ---- LOGO MARQUEE PAUSE ON HOVER ---- */
  const logoTrack = document.querySelector('.logo-track');
  if (logoTrack) {
    logoTrack.addEventListener('mouseenter', () => logoTrack.style.animationPlayState = 'paused');
    logoTrack.addEventListener('mouseleave', () => logoTrack.style.animationPlayState = 'running');
  }

  /* ---- PRICING CARD HIGHLIGHT ---- */
  document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      document.querySelectorAll('.pricing-card').forEach(c => {
        if (c !== card) c.style.opacity = '0.75';
      });
    });
    card.addEventListener('mouseleave', () => {
      document.querySelectorAll('.pricing-card').forEach(c => {
        c.style.opacity = '1';
      });
    });
  });

  /* ---- CONSOLE EASTER EGG ---- */
  console.log(
    '%c🚀 Razorpay Clone — Built by Manoj Kumar Deekonda\n%cQSkill Internship Submission | Powered by ❤️ and clean code',
    'color: #2d63f0; font-size: 16px; font-weight: bold;',
    'color: #718096; font-size: 12px;'
  );

});
