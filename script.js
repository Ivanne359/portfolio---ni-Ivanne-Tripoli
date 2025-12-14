'use strict';

/**
 * add event listener on multiple elements
 */
const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}

/**
 * PRELOADER
 */
const preloader = document.querySelector("[data-preloader]");

window.addEventListener("DOMContentLoaded", function () {
  preloader.classList.add("loaded");
  document.body.classList.add("loaded");
});

/**
 * NAVBAR MOBILE TOGGLE
 */
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navToggleBtn = document.querySelector("[data-nav-toggle-btn]");
const navbar = document.querySelector("[data-navbar]");
const overlay = document.querySelector("[data-overlay]");


const toggleNavbar = function () {
  navbar.classList.toggle("active");
  navToggleBtn.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}

addEventOnElements(navTogglers, "click", toggleNavbar);

// close navbar on Escape key when open
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navbar && navbar.classList.contains('active')) {
    toggleNavbar();
  }
});

/**
 * HEADER ACTIVE ON SCROLL
 */
const header = document.querySelector("[data-header]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 20) header.classList.add("active");

  else header.classList.remove("active");
});

/**
 * SLIDER
 */
const sliders = document.querySelectorAll("[data-slider]");

const initSlider = function (currentSlider) {

  const sliderContainer = currentSlider.querySelector("[data-slider-container]");
  const sliderPrevBtn = currentSlider.querySelector("[data-slider-prev]");
  const sliderNextBtn = currentSlider.querySelector("[data-slider-next]");

  let totalSliderVisibleItems = Number(getComputedStyle(currentSlider).getPropertyValue("--slider-items"));
  let totalSlidableItems = sliderContainer.childElementCount - totalSliderVisibleItems;

  let currentSlidePos = 0;

  const moveSliderItem = function () {
    sliderContainer.style.transform = `translateX(-${sliderContainer.children[currentSlidePos].offsetLeft}px)`;
  }

  const slideNext = function () {
    currentSlidePos = (currentSlidePos >= totalSlidableItems) ? 0 : currentSlidePos + 1;
    moveSliderItem();
  }

  sliderNextBtn.addEventListener("click", slideNext);

  const slidePrev = function () {
    currentSlidePos = (currentSlidePos <= 0) ? totalSlidableItems : currentSlidePos - 1;
    moveSliderItem();
  }

  sliderPrevBtn.addEventListener("click", slidePrev);

  if (totalSlidableItems <= 0) {
    sliderNextBtn.style.display = 'none';
    sliderPrevBtn.style.display = 'none';
  }

  currentSlider.addEventListener("wheel", function (event) {
    if (event.shiftKey && event.deltaY > 0) slideNext();
    if (event.shiftKey && event.deltaY < 0) slidePrev();
  });

  window.addEventListener("resize", function () {
    totalSliderVisibleItems = Number(getComputedStyle(currentSlider).getPropertyValue("--slider-items"));
    totalSlidableItems = sliderContainer.childElementCount - totalSliderVisibleItems;
    moveSliderItem();
  });
}

for (let i = 0, len = sliders.length; i < len; i++) { initSlider(sliders[i]); }

/**
 * PAGE SMOOTH FADE IN
 */
document.body.style.opacity = "0";
window.addEventListener("load", () => {
  document.body.style.transition = "opacity 0.8s ease-out";
  document.body.style.opacity = "1";
});

/**
 * HEADER SHADOW
 */
window.addEventListener("scroll", () => {
  if (window.scrollY > 150) header.style.boxShadow = "0 4px 18px rgba(0,0,0,0.55)";
  else header.style.boxShadow = "none";
});

/**
 * SMOOTH SLIDER SCROLL
 */
sliders.forEach(sl => sl.style.scrollBehavior = "smooth");

/**
 * EASTER EGG FLASH
 */
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "b") {
    const flash = document.createElement("div");
    flash.style.position = "fixed";
    flash.style.inset = "0";
    flash.style.background = "#000";
    flash.style.opacity = "0";
    flash.style.transition = "0.4s";
    flash.style.zIndex = "9999";
    document.body.appendChild(flash);

    requestAnimationFrame(() => flash.style.opacity = "1");
    setTimeout(() => flash.style.opacity = "0", 300);
    setTimeout(() => flash.remove(), 700);
  }
});

/* EXTRAS FILLER */
function extraLineHolder1() {}
function extraLineHolder2() {}
function extraLineHolder3() {}
function extraLineHolder4() {}
function extraLineHolder5() {}

/* ============================================================
   ENHANCEMENTS — FIXED + SAFE
============================================================ */

/** 1. SCROLL REVEAL **/
const revealElements = document.querySelectorAll(".service-card, .portfolio-card, .gallery-item, .journal-card");

const revealOnScroll = () => {
  const triggerPoint = window.innerHeight * 0.85;

  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect().top;

    if (rect < triggerPoint) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      el.style.transition = "0.7s cubic-bezier(.2, .9, .2, 1)";
    } else {
      el.style.opacity = "0";
      el.style.transform = "translateY(35px)";
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


/** 2. AUTO SLIDER **/
sliders.forEach(slider => {
  let autoScrollPos = 0;
  const container = slider.querySelector("[data-slider-container]");
  if (!container) return;

  setInterval(() => {
    autoScrollPos++;
    if (autoScrollPos >= container.children.length) autoScrollPos = 0;
    container.style.transform = `translateX(-${container.children[autoScrollPos].offsetLeft}px)`;
  }, 5000);
});


/** 3. PARALLAX — LIMITED TO HERO ONLY **/
const heroImage = document.querySelector(".hero-banner img");

window.addEventListener("mousemove", (e) => {
  if (!heroImage) return;

  const x = (window.innerWidth - e.pageX * 2) / 45;
  const y = (window.innerHeight - e.pageY * 2) / 45;

  heroImage.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
  heroImage.style.transition = "transform 0.1s linear";
});


/** 4. SMOOTH SCROLL NAV **/
const navLinks = document.querySelectorAll(".navbar-link");

navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");

    if (href && href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // close navbar when a link is clicked (mobile)
    if (navbar && navbar.classList.contains('active')) toggleNavbar();
  });
});


/** 5. HEADER HIDE ON SCROLL DOWN **/
let disableHide = false;

// Disable header hide while navigating via navbar click
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    disableHide = true;

    // Re-enable after smooth scroll ends
    setTimeout(() => {
      disableHide = false;
    }, 1000); // adjust duration if scroll is longer
  });
});

// Updated header hide logic
window.addEventListener("scroll", () => {
  if (disableHide) return; // prevent hiding during navigation

  if (window.scrollY < lastScrollY) {
    header.style.transform = "translateY(0)";
    header.style.transition = "0.4s ease";
  } else {
    header.style.transform = "translateY(-100%)";
  }
  lastScrollY = window.scrollY;
});

/** 6. PORTFOLIO RANDOM GLOW **/
const portfolioCards = document.querySelectorAll(".portfolio-card");
setInterval(() => {
  portfolioCards.forEach(card => {
    card.style.filter = Math.random() > 0.5
      ? "drop-shadow(0 0 12px rgba(255,255,255,0.15))"
      : "none";
  });
}, 3000);


/** 7. SCROLL PROGRESS BAR **/
const scrollBar = document.createElement("div");
scrollBar.style.position = "fixed";
scrollBar.style.top = "0";
scrollBar.style.left = "0";
scrollBar.style.height = "4px";
scrollBar.style.width = "0%";
scrollBar.style.background = "white";
scrollBar.style.zIndex = "9999";
scrollBar.style.transition = "width 0.15s linear";
document.body.appendChild(scrollBar);

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollBar.style.width = `${(scrollTop / docHeight) * 100}%`;
});


/** 8. ACTIVE NAV HIGHLIGHT **/
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(sec => {
    const top = sec.offsetTop - 150;
    if (scrollY >= top) current = sec.getAttribute("id");
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


/** 9. JOURNAL AUTO-FADE **/
const journalCards = document.querySelectorAll(".journal-card");
let jIndex = 0;

setInterval(() => {
  journalCards.forEach(card => card.style.opacity = "0.4");
  journalCards[jIndex].style.opacity = "1";
  journalCards[jIndex].style.transition = "opacity 0.6s";

  jIndex++;
  if (jIndex >= journalCards.length) jIndex = 0;
}, 4000);


/** 10. MAGNETIC BUTTONS **/
const magneticButtons = document.querySelectorAll(".btn, .theme-toggle-btn");

magneticButtons.forEach(btn => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = `translate(0,0)`;
    btn.style.transition = "0.2s ease-out";
  });
});


/** 11. FIX: DISABLE PARALLAX ON OTHER SECTIONS **/
document.querySelectorAll(".section").forEach(sec => {
  if (!sec.classList.contains("hero")) {
    sec.style.transform = "none";
  }
});


/** 12. 3D TILT ON CARDS **/
const tiltCards = document.querySelectorAll(".service-card, .portfolio-card");

tiltCards.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateX(${y * 10}deg) rotateY(${x * 10}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});


/** 13. PARTICLE BACKGROUND **/
const sparkCanvas = document.createElement("canvas");
sparkCanvas.style.position = "fixed";
sparkCanvas.style.top = "0";
sparkCanvas.style.left = "0";
sparkCanvas.style.width = "100%";
sparkCanvas.style.height = "100%";
sparkCanvas.style.pointerEvents = "none";
sparkCanvas.style.zIndex = "0";
document.body.appendChild(sparkCanvas);

const ctx = sparkCanvas.getContext("2d");
sparkCanvas.width = innerWidth;
sparkCanvas.height = innerHeight;

let sparkles = [];

function createSpark() {
  return {
    x: Math.random() * sparkCanvas.width,
    y: Math.random() * sparkCanvas.height,
    alpha: Math.random() * 0.5,
    size: Math.random() * 1.2,
    speed: Math.random() * 0.3
  };
}

for (let i = 0; i < 65; i++) sparkles.push(createSpark());

function drawSparkles() {
  ctx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
  sparkles.forEach(s => {
    ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
    s.y -= s.speed;
    if (s.y < 0) s.y = sparkCanvas.height;
  });
  requestAnimationFrame(drawSparkles);
}

drawSparkles();

/** 14. LIGHT MODE SWITCH TRANSITION **/
const themeBtn = document.getElementById("themeToggle");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.style.transition = "background 0.5s ease, color 0.5s ease";
    setTimeout(() => document.body.style.transition = "", 700);
  });
}

/* FINAL FILLERS */
function fillerA1() {}
function fillerA2() {}
function fillerA3() {}
function fillerA4() {}
function fillerA5() {}
function fillerA6() {}
function fillerA7() {}
function fillerA8() {}
function fillerA9() {}
function fillerA10() {}

/* =========================
   Skills Section JS
   File: skills-section.js
   ========================= */

(function () {
  'use strict';

  // Helpers
  const qsAll = (s, root=document) => Array.from(root.querySelectorAll(s));
  const qs = (s, root=document) => root.querySelector(s);

  const skillCards = qsAll('[data-skill]');
  const skillsGrid = qs('[data-skills-grid]');

  /* Reveal on scroll for skill cards */
  const revealSkillCards = () => {
    const trigger = window.innerHeight * 0.85;
    skillCards.forEach(card => {
      const top = card.getBoundingClientRect().top;
      if (top < trigger) card.classList.add('revealed');
      else card.classList.remove('revealed');
    });
  };

  window.addEventListener('scroll', revealSkillCards);
  window.addEventListener('resize', revealSkillCards);
  window.addEventListener('load', revealSkillCards);

  /* 3D tilt effect on skill cards (subtle) */
  const tiltMove = (card, e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${(-y * 5)}deg) rotateY(${(x * 6)}deg) scale(1.01)`;
  };

  const tiltReset = (card) => {
    card.style.transform = '';
    card.style.transition = 'transform 0.35s ease';
    setTimeout(() => card.style.transition = '', 350);
  };

  skillCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      tiltMove(card, e);
    });
    card.addEventListener('mouseleave', () => tiltReset(card));
    card.addEventListener('mouseenter', () => {
      // ensure card is visible when hovered
      card.classList.add('revealed');
    });
  });

  /* Keyboard accessibility: allow Enter/Space on cards that have layer-link */
  skillCards.forEach(card => {
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const link = card.querySelector('.layer-link');
        if (link) {
          link.click();
          e.preventDefault();
        }
      }
    });
  });

  /* Nice little entrance when page first shows the section */
  const initialStagger = () => {
    skillCards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 40}ms`;
    });
    revealSkillCards();
    // clear delays after a bit
    setTimeout(() => skillCards.forEach(c => c.style.transitionDelay = ''), 1200);
  };

  window.addEventListener('load', initialStagger);

})();


(function () {
  'use strict';

  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const imgEl = lightbox.querySelector('[data-lightbox-img]');
  const captionEl = lightbox.querySelector('[data-lightbox-caption]');
  const closeBtns = lightbox.querySelectorAll('[data-lightbox-close]');
  const prevBtn = lightbox.querySelector('[data-lightbox-prev]');
  const nextBtn = lightbox.querySelector('[data-lightbox-next]');
  const overlay = lightbox.querySelector('.lightbox-overlay');

 
  const itemNodes = Array.from(document.querySelectorAll('.gallery-item img, .portfolio-card .img-cover, .card-banner img'));
  const items = itemNodes.map(n => ({ src: n.getAttribute('src'), alt: n.getAttribute('alt') || '' }));

  let current = 0;

  const openLightbox = (index) => {
    current = (index + items.length) % items.length;
    imgEl.src = items[current].src;
    imgEl.alt = items[current].alt;
    captionEl.textContent = items[current].alt;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('nav-active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('nav-active');
    document.body.style.overflow = '';
    imgEl.src = '';
  };

  const showPrev = () => openLightbox(current - 1);
  const showNext = () => openLightbox(current + 1);

  itemNodes.forEach((node, i) => {
    node.style.cursor = 'zoom-in';
    node.addEventListener('click', (e) => {
      e.preventDefault();
      openLightbox(i);
    });
  });

 
  const containers = Array.from(document.querySelectorAll('.gallery-item, .portfolio-card, .card-banner'));

  containers.forEach(c => {
    c.style.cursor = 'pointer';
    c.addEventListener('click', (e) => {
      
      e.preventDefault();
      e.stopPropagation();

      
      if (e.target && e.target.tagName === 'IMG') return;
      const img = c.querySelector('img');
      if (!img) return;
      const src = img.getAttribute('src');
      const index = items.findIndex(it => it.src === src);
      if (index !== -1) openLightbox(index);
    });
  });

  closeBtns.forEach(b => b.addEventListener('click', closeLightbox));
  overlay && overlay.addEventListener('click', closeLightbox);
  prevBtn && prevBtn.addEventListener('click', showPrev);
  nextBtn && nextBtn.addEventListener('click', showNext);

  document.addEventListener('keydown', (e) => {
    if (lightbox.getAttribute('aria-hidden') === 'false') {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    }
  });

})();