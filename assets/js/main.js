document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // Cookie Consent
  const cookieConsent = document.getElementById('cookie-consent');
  const acceptCookiesBtn = document.getElementById('accept-cookies');

  // Check if user already accepted cookies (simple local storage check)
  if (!localStorage.getItem('cookiesAccepted')) {
    // Show banner after a slight delay
    setTimeout(() => {
      cookieConsent.classList.remove('translate-y-full');
    }, 1000);
  } else {
    cookieConsent.classList.add('hidden');
  }

  if (acceptCookiesBtn) {
    acceptCookiesBtn.addEventListener('click', () => {
      localStorage.setItem('cookiesAccepted', 'true');
      cookieConsent.classList.add('translate-y-full');
      setTimeout(() => {
        cookieConsent.classList.add('hidden');
      }, 300); // Wait for transition
    });
  }

  // Current Date and Time
  const dateElement = document.getElementById('current-date-time');
  if (dateElement) {
    const updateDateTime = () => {
      const now = new Date();
      const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
      };
      // Format to Arabic
      dateElement.textContent = now.toLocaleDateString('ar-SA', options).replace('،', '');
    };
    
    updateDateTime();
    // Update every minute
    setInterval(updateDateTime, 60000);
  }

  // Tabs Logic
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      tabBtns.forEach(b => {
        b.classList.remove('bg-moc', 'text-white', 'active');
        b.classList.add('text-ink', 'hover:bg-soft');
      });
      // Add active class to clicked button
      btn.classList.add('bg-moc', 'text-white', 'active');
      btn.classList.remove('text-ink', 'hover:bg-soft');

      // Hide all contents
      tabContents.forEach(content => {
        content.classList.add('hidden');
        content.classList.remove('block');
      });
      // Show target content
      const targetId = btn.getAttribute('data-target');
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.remove('hidden');
        targetContent.classList.add('block');
      }
    });
  });

  // Counters Animation (Intersection Observer)
  const counters = document.querySelectorAll('.counter');
  const countersSection = document.getElementById('counters-section');

  if (counters.length > 0 && countersSection) {
    let hasAnimated = false;
    
    const animateCounters = () => {
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // ms
        const increment = target / (duration / 16); // 60fps

        let current = 0;
        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.innerText = Math.ceil(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.innerText = target;
          }
        };
        updateCounter();
      });
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        animateCounters();
        hasAnimated = true;
      }
    }, { threshold: 0.5 });

    observer.observe(countersSection);
  }

  // Dropdown Logic
  const navItems = document.querySelectorAll('.nav-item');
  let closeTimeout;

  const closeAllDropdowns = () => {
    navItems.forEach(item => {
      const btn = item.querySelector('button');
      const menu = item.querySelector('.dropdown');
      const caret = item.querySelector('.caret');
      if (menu && !menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (caret) caret.classList.remove('rotate-180');
      }
    });
  };

  navItems.forEach(item => {
    const btn = item.querySelector('button');
    const menu = item.querySelector('.dropdown');
    const caret = item.querySelector('.caret');

    if (!btn || !menu) return;

    const openDropdown = () => {
      closeAllDropdowns();
      menu.classList.remove('hidden');
      btn.setAttribute('aria-expanded', 'true');
      if (caret) caret.classList.add('rotate-180');
    };

    const closeDropdown = () => {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
      if (caret) caret.classList.remove('rotate-180');
    };

    // Desktop hover
    item.addEventListener('mouseenter', () => {
      if (window.innerWidth >= 1024) {
        clearTimeout(closeTimeout);
        openDropdown();
      }
    });

    item.addEventListener('mouseleave', () => {
      if (window.innerWidth >= 1024) {
        closeTimeout = setTimeout(() => {
          closeDropdown();
        }, 150);
      }
    });

    // Touch / Click
    btn.addEventListener('click', (e) => {
      if (window.innerWidth < 1024 || e.pointerType === 'touch') {
        e.preventDefault();
        const isOpen = !menu.classList.contains('hidden');
        if (isOpen) {
          closeDropdown();
        } else {
          openDropdown();
        }
      }
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) {
      closeAllDropdowns();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
    }
  });

});
