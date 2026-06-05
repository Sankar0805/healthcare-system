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
});
