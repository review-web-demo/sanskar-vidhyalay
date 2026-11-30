// 1. Initialize Lenis Smooth Scroll
document.addEventListener('DOMContentLoaded', () => {
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Smooth anchor navigation with Lenis
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            lenis.scrollTo(targetEl, { offset: -72 });
          }
        }
      });
    });
  }

  // 2. Scroll Reveal Observer (Normal Smooth Fade-Up)
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => observer.observe(el));

  // 3. 10-Second Auto Admission Enquiry Modal
  setTimeout(() => {
    if (!window.modalShown) {
      openEnquiryModal();
    }
  }, 10000);
});

// Hero Slider Controls
let currentSlide = 0;
const totalSlides = 3;

function showSlide(index) {
  for (let i = 0; i < totalSlides; i++) {
    const slide = document.getElementById(`slide-${i}`);
    const dot = document.getElementById(`dot-${i}`);
    if (!slide || !dot) continue;
    if (i === index) {
      slide.classList.remove('slide-hidden');
      slide.classList.add('slide-active');
      dot.classList.remove('bg-white/40');
      dot.classList.add('bg-amber-400');
    } else {
      slide.classList.remove('slide-active');
      slide.classList.add('slide-hidden');
      dot.classList.remove('bg-amber-400');
      dot.classList.add('bg-white/40');
    }
  }
  currentSlide = index;
}

function nextSlide() {
  showSlide((currentSlide + 1) % totalSlides);
}

function prevSlide() {
  showSlide((currentSlide - 1 + totalSlides) % totalSlides);
}

function goToSlide(index) {
  showSlide(index);
}

setInterval(nextSlide, 5000);

// FAQ Accordion Toggle
function toggleFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// Admission Enquiry Modal
window.modalShown = false;

function openEnquiryModal() {
  const modal = document.getElementById('enquiry-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  window.modalShown = true;
}

function closeEnquiryModal() {
  const modal = document.getElementById('enquiry-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// Mobile Slide-out Drawer
function toggleMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  if (drawer) drawer.classList.toggle('hidden');
}

// Form Submission Handler
function handleEnquirySubmit(event) {
  event.preventDefault();
  alert('Thank you! Your admission enquiry for Sanskar Vidhyalay has been received. Our office will contact you within 24 hours.');
  closeEnquiryModal();
}
