// Active Link Highlighting - Highlights navigation links based on current scroll position
function highlightActiveLink() {
  const sections = document.querySelectorAll('[id^="page"]');
  const navLinks = document.querySelectorAll('a[id$="-Link"], a[id="predict_button"], a[id="arrow"]');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const linkTarget = link.getAttribute('id').replace('-Link', '').replace('_button', '');
      
      if (current.includes(linkTarget.toLowerCase()) || current === 'page2') {
        link.classList.add('active');
      }
    });
  });
}

// Scroll Animation - Elements fade in as they come into view
function scrollAnimation() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll, .card, section').forEach(el => {
    el.classList.add('scroll-animation');
    observer.observe(el);
  });
}

// Smooth Hover Effects - Add visual feedback on interactive elements
function hoverEffects() {
  const buttons = document.querySelectorAll('button, a.btn, .card, [role="button"]');
  
  buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
      this.style.transition = 'all 0.3s ease';
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
}

// Mobile Menu Toggle - Responsive navigation menu
function mobileMenuToggle() {
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  if (!menuToggle || !navMenu) return;
  
  menuToggle.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('open');
  });
  
  // Close menu when a link is clicked
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
      navMenu.classList.remove('active');
      menuToggle.classList.remove('open');
    });
  });
}

// Form Validation - Client-side validation for forms
function formValidation() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      let isValid = true;
      const inputs = form.querySelectorAll('input, textarea, select');
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          input.classList.add('error');
          isValid = false;
        } else {
          input.classList.remove('error');
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(input.value)) {
            input.classList.add('error');
            isValid = false;
          }
        }
      });
      
      if (!isValid) {
        e.preventDefault();
      }
    });
  });
}

// Scroll Progress Indicator - Shows reading progress on page
function scrollProgressBar() {
  const progressBar = document.getElementById('progress-bar');
  
  if (!progressBar) return;
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = scrollTop / docHeight;
    progressBar.style.width = scrolled * 100 + '%';
  });
}

// Smooth Page Transitions - Fade effect when navigating
function pageTransitions() {
  const navLinks = document.querySelectorAll('a[id$="-Link"], a[id="predict_button"], a[id="arrow"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      document.body.style.opacity = '0.95';
      setTimeout(() => {
        document.body.style.opacity = '1';
      }, 100);
    });
  });
}

// Mouse Movement Animation - Creates interactive cursor effects
function mouseMovementAnimation() {
  const root = document.documentElement;
  let mouseX = 0;
  let mouseY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Update CSS variables for potential use in other elements
    root.style.setProperty('--mouse-x', mouseX + 'px');
    root.style.setProperty('--mouse-y', mouseY + 'px');
    
    // Create subtle glow effect on interactive elements
    const interactive = document.querySelectorAll('button, a, input, textarea, select');
    interactive.forEach(el => {
      const rect = el.getBoundingClientRect();
      const elX = rect.left + rect.width / 2;
      const elY = rect.top + rect.height / 2;
      const distance = Math.sqrt(Math.pow(mouseX - elX, 2) + Math.pow(mouseY - elY, 2));
      
      if (distance < 100) {
        el.style.boxShadow = `0 0 ${20 - distance * 0.15}px rgba(138, 164, 255, ${0.3 - distance * 0.003})`;
      } else {
        el.style.boxShadow = '';
      }
    });
  });
}

// Parallax Background Effect
function parallaxEffect() {
  document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.card, #page1 #image-block, #page2 #image-box, #page3 #image-box, #page4 #image-box');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    cards.forEach(card => {
      if (card) {
        const xMove = (x - 0.5) * 10;
        const yMove = (y - 0.5) * 10;
        card.style.transform = `perspective(1000px) rotateX(${yMove}deg) rotateY(${xMove}deg) translateZ(0)`;
        card.style.transition = 'transform 0.3s ease-out';
      }
    });
  });
}

// Text Letter Animation - Staggered letter appearance
function textLetterAnimation() {
  const headings = document.querySelectorAll('h1, h2, h3');
  headings.forEach(heading => {
    const text = heading.innerText;
    heading.innerHTML = text.split('').map((letter, index) => {
      return `<span style="display: inline-block; animation: letterPop 0.6s ease ${index * 0.05}s both;">${letter}</span>`;
    }).join('');
  });
}

// Number Counter Animation - Animate numbers on scroll
function numberCounterAnimation() {
  const counters = document.querySelectorAll('[data-count]');
  
  const updateCount = (counter) => {
    const target = parseInt(counter.getAttribute('data-count'));
    const increment = target / 30;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.innerText = target;
        clearInterval(timer);
      } else {
        counter.innerText = Math.floor(current);
      }
    }, 30);
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        updateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  });
  
  counters.forEach(counter => observer.observe(counter));
}

// Gradient Animation - Animated background gradients
function gradientAnimation() {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    
    .gradient-animate {
      background-size: 200% 200%;
      animation: gradientShift 15s ease infinite;
    }
  `;
  document.head.appendChild(style);
}

// Ripple Effect on Buttons
function rippleEffect() {
  const buttons = document.querySelectorAll('button');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// Floating Animation - Elements gently float up and down
function floatingAnimation() {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }
    
    .float-animate {
      animation: float 3s ease-in-out infinite;
    }
  `;
  document.head.appendChild(style);
  
  const floatElements = document.querySelectorAll('.card, #image-block, [class*="box"]');
  floatElements.forEach((el, index) => {
    el.classList.add('float-animate');
    el.style.animationDelay = (index * 0.2) + 's';
  });
}

// Navigation Link Functions
function aboutLink() {
  const aboutLink = document.getElementById('About-Link');

  aboutLink.addEventListener('click', function (event) {
    event.preventDefault();
    document.getElementById('page5').scrollIntoView({ behavior: 'smooth' });
  });
}

function faqLink() {
  const aboutLink = document.getElementById('faq-Link');

  aboutLink.addEventListener('click', function (event) {
    event.preventDefault();
    document.getElementById('page6').scrollIntoView({ behavior: 'smooth' });
  });
}

function contactLink() {
  const aboutLink = document.getElementById('Contact-Link');

  aboutLink.addEventListener('click', function (event) {
    event.preventDefault();
    document.getElementById('page7').scrollIntoView({ behavior: 'smooth' });
  });
}

function predictLink() {
  const aboutLink = document.getElementById('predict_button');

  aboutLink.addEventListener('click', function (event) {
    event.preventDefault();
    document.getElementById('page2').scrollIntoView({ behavior: 'smooth' });
  });
}

// Image Loading Handler - Handles lazy loading and fallbacks
function imageLoadingHandler() {
  const images = document.querySelectorAll('img[loading="lazy"]');
  
  images.forEach(img => {
    const container = img.closest('.image-container');
    
    // Handle successful image load
    img.addEventListener('load', function() {
      if (container) {
        container.style.backgroundColor = 'transparent';
      }
      this.style.opacity = '1';
    });
    
    // Handle image load errors
    img.addEventListener('error', function() {
      // Create a gradient placeholder if image fails
      if (container) {
        container.style.background = 'linear-gradient(135deg, #8AA4FF 0%, #426CFF 100%)';
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.justifyContent = 'center';
        
        // Add error message or icon
        const errorDiv = document.createElement('div');
        errorDiv.style.color = 'white';
        errorDiv.style.fontSize = '1.5rem';
        errorDiv.style.textAlign = 'center';
        errorDiv.style.padding = '2rem';
        errorDiv.innerHTML = '📸<br>Healthcare<br>Image';
        
        // Hide the broken image
        this.style.display = 'none';
        container.appendChild(errorDiv);
      }
    });
    
    // Trigger loading if image is already cached
    if (img.complete) {
      if (img.naturalHeight === 0) {
        img.dispatchEvent(new Event('error'));
      } else {
        img.dispatchEvent(new Event('load'));
      }
    }
  });
}

function backtop(){
  document.addEventListener('DOMContentLoaded', function () {
    const arrow = document.getElementById('arrow');
    const page1 = document.getElementById('page1');

    arrow.addEventListener('click', function () {
      page1.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// Initialize all features
document.addEventListener('DOMContentLoaded', function() {
  aboutLink();
  faqLink();
  contactLink();
  predictLink();
  backtop();
  highlightActiveLink();
  scrollAnimation();
  hoverEffects();
  mobileMenuToggle();
  formValidation();
  scrollProgressBar();
  pageTransitions();
  mouseMovementAnimation();
  parallaxEffect();
  rippleEffect();
  gradientAnimation();
  imageLoadingHandler();
  floatingAnimation();
  numberCounterAnimation();
});
