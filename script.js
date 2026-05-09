/**
 * Lize Marais Wildlife & Hunting - Vanilla JavaScript
 * Implements scroll animations, parallax effects, and interactive elements
 */

document.addEventListener('DOMContentLoaded', function() {
  // ================================================
  // HEADER SCROLL EFFECT
  // ================================================
  const header = document.getElementById('header');
  
  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Check on load

  // ================================================
  // MOBILE MENU TOGGLE
  // ================================================
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  mobileMenuBtn.addEventListener('click', function() {
    this.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });

  // Close mobile menu when clicking a link
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', function() {
      mobileMenuBtn.classList.remove('active');
      mobileMenu.classList.remove('active');
    });
  });

  // ================================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerHeight = header.offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ================================================
  // SCROLL ANIMATIONS (Intersection Observer)
  // ================================================
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  const observerOptions = {
    root: null,
    rootMargin: '-100px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        
        // Unobserve after animation triggers (one-time animation)
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });

  // ================================================
  // PARALLAX EFFECT ON HERO IMAGE
  // ================================================
  const heroSection = document.querySelector('.hero');
  const heroBg = document.querySelector('.hero-bg');
  const heroContent = document.querySelector('.hero-content');
  
  function handleParallax() {
    if (!heroSection || !heroBg) return;
    
    const scrolled = window.scrollY;
    const heroHeight = heroSection.offsetHeight;
    
    // Only apply parallax when hero is in view
    if (scrolled < heroHeight) {
      const parallaxValue = scrolled * 0.3;
      const scaleValue = 1 + (scrolled * 0.0001);
      const opacityValue = 1 - (scrolled / heroHeight * 1.2);
      
      heroBg.style.transform = `translateY(${parallaxValue}px) scale(${scaleValue})`;
      
      if (heroContent) {
        heroContent.style.opacity = Math.max(0, opacityValue);
      }
    }
  }
  
  // Use requestAnimationFrame for smooth parallax
  let ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        handleParallax();
        ticking = false;
      });
      ticking = true;
    }
  });

  // ================================================
  // GALLERY SCROLL ANIMATION
  // ================================================
  const gallerySection = document.getElementById('gallery');
  const galleryRow1 = document.querySelector('.gallery-row-1');
  const galleryRow2 = document.querySelector('.gallery-row-2');
  
  function handleGalleryScroll() {
    if (!gallerySection || !galleryRow1 || !galleryRow2) return;
    
    const sectionTop = gallerySection.offsetTop;
    const sectionHeight = gallerySection.offsetHeight;
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    
    // Calculate how far into the section we've scrolled
    const sectionStart = sectionTop - windowHeight;
    const sectionEnd = sectionTop + sectionHeight;
    
    if (scrollY > sectionStart && scrollY < sectionEnd) {
      const progress = (scrollY - sectionStart) / (sectionEnd - sectionStart);
      
      // Row 1 moves left
      const row1Offset = progress * -100; // -10% at full scroll
      galleryRow1.style.transform = `translateX(${row1Offset}px)`;
      
      // Row 2 moves right
      const row2Offset = progress * 100; // +10% at full scroll
      galleryRow2.style.transform = `translateX(${row2Offset}px)`;
    }
  }
  
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        handleGalleryScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  // ================================================
  // CONTACT FORM HANDLING
  // ================================================
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      console.log('Form submitted:', data);
      
      // Show success message (in real implementation, send to server)
      alert('Thank you for your message! We will get back to you soon.');
      this.reset();
    });
  }

  // ================================================
  // IMAGE LAZY LOADING (for performance)
  // ================================================
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  }, {
    rootMargin: '50px'
  });
  
  images.forEach(img => {
    imageObserver.observe(img);
  });

  // ================================================
  // SCROLL INDICATOR HIDE ON SCROLL
  // ================================================
  const scrollIndicator = document.querySelector('.scroll-indicator');
  
  if (scrollIndicator) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 100) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
      } else {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = 'auto';
      }
    });
  }

  // ================================================
  // NAVIGATION ACTIVE STATE
  // ================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-desktop .nav-link, .nav-mobile .nav-link-mobile');
  
  function updateActiveNav() {
    const scrollY = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  
  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav(); // Check on load

  // ================================================
  // CURSOR ANIMATION (Optional - for desktop)
  // ================================================
  if (window.matchMedia('(min-width: 1024px)').matches) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      border: 1px solid rgba(212, 146, 74, 0.5);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transition: transform 0.1s ease, width 0.2s ease, height 0.2s ease;
      transform: translate(-50%, -50%);
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
    
    // Enlarge cursor on hover over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '40px';
        cursor.style.height = '40px';
        cursor.style.borderColor = 'rgba(212, 146, 74, 0.8)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.borderColor = 'rgba(212, 146, 74, 0.5)';
      });
    });
  }

  // ================================================
  // PRELOADER (Optional)
  // ================================================
  window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Trigger initial animations after page load
    setTimeout(() => {
      document.querySelectorAll('.hero .animate-on-scroll').forEach(el => {
        el.classList.add('visible');
      });
    }, 100);
  });

  console.log('Lize Marais Wildlife & Hunting - Website initialized');
});