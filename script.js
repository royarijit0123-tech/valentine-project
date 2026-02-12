/* ==================== VALENTINE'S DAY WEBSITE - JAVASCRIPT ==================== */

// ==================== DOM ELEMENTS ====================
const floatingHeartsContainer = document.getElementById("floatingHearts");
const musicControl = document.getElementById("musicControl");
const bgMusic = document.getElementById("bgMusic");
const enterBtn = document.getElementById("enterBtn");
const envelope = document.getElementById("envelope");
const letterPaper = document.getElementById("letterPaper");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const questionContainer = document.getElementById("questionContainer");
const questionButtons = document.getElementById("questionButtons");
const celebrationMessage = document.getElementById("celebrationMessage");
const celebrationEffects = document.getElementById("celebrationEffects");
const galleryModal = document.getElementById("galleryModal");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
const modalClose = document.getElementById("modalClose");
const galleryItems = document.querySelectorAll(".gallery-item");
const timelineItems = document.querySelectorAll(".timeline-item");
const letterLines = document.querySelectorAll(".letter-line");
const loadingScreen = document.getElementById("loadingScreen");
const cursorTrail = document.getElementById("cursorTrail");
const landingParticles = document.getElementById("landingParticles");
const sectionSparkleCanvases = document.querySelectorAll(
  ".section-sparkle-canvas",
);

// ==================== CONFIGURATION ====================
const config = {
  // Customize your relationship start date (YYYY, MM-1, DD)
  relationshipStartDate: new Date(2024, 9, 15), // September 15, 2024
  heartEmojis: ["💕", "💖", "💗", "💝", "💘", "❤️", "🩷", "💓"],
  confettiColors: [
    "#6c1f3c",
    "#922b4a",
    "#c44569",
    "#e17055",
    "#fab1a0",
    "#d4a574",
    "#f7e7ce",
  ],
  noButtonTexts: [
    "NO 😢",
    "Are you sure? 🥺",
    "Think again ❤️",
    "Please? 💕",
    "You can't escape love 😌",
    "Pretty please? 🥹",
    "I won't give up! 💖",
    "Just say yes! 💗",
    "One more chance? 💝",
  ],
};

// ==================== STATE ====================
let isMusicPlaying = false;
let noClickCount = 0;

// ==================== FLOATING HEARTS ====================
function createFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent =
    config.heartEmojis[Math.floor(Math.random() * config.heartEmojis.length)];
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = Math.random() * 8 + 8 + "s";
  heart.style.animationDelay = Math.random() * 2 + "s";
  floatingHeartsContainer.appendChild(heart);

  // Remove heart after animation completes
  setTimeout(() => {
    heart.remove();
  }, 20000);
}

// Generate hearts continuously
function startFloatingHearts() {
  // Initial burst of hearts
  for (let i = 0; i < 15; i++) {
    setTimeout(createFloatingHeart, i * 300);
  }
  // Continuous heart generation
  setInterval(createFloatingHeart, 2000);
}

// ==================== MUSIC CONTROL ====================
function toggleMusic() {
  if (isMusicPlaying) {
    bgMusic.pause();
    musicControl.classList.remove("playing");
    musicControl.querySelector(".music-status").textContent = "Play";
  } else {
    bgMusic.play().catch((err) => {
      console.log("Music autoplay blocked. Click to play.");
    });
    musicControl.classList.add("playing");
    musicControl.querySelector(".music-status").textContent = "Pause";
  }
  isMusicPlaying = !isMusicPlaying;
}

musicControl.addEventListener("click", toggleMusic);

// ==================== SMOOTH SCROLL ====================
enterBtn.addEventListener("click", () => {
  document.getElementById("timeline").scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});

// ==================== SCROLL ANIMATIONS ====================
function handleScrollAnimations() {
  const triggerBottom = window.innerHeight * 0.85;

  // Timeline items animation
  timelineItems.forEach((item) => {
    const itemTop = item.getBoundingClientRect().top;
    if (itemTop < triggerBottom) {
      item.classList.add("visible");
    }
  });
}

// ==================== GALLERY MODAL ====================
galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    const placeholder = item.querySelector(".gallery-placeholder");
    const caption = item.dataset.caption || "Our precious memory ❤️";

    if (img) {
      modalImage.src = img.src;
      modalImage.alt = caption;
    } else {
      // Placeholder image for demo
      modalImage.src =
        "data:image/svg+xml," +
        encodeURIComponent(`
                <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
                    <rect fill="#ffd6e0" width="400" height="400"/>
                    <text x="50%" y="50%" text-anchor="middle" fill="#ff6b9d" font-size="40">💖</text>
                    <text x="50%" y="60%" text-anchor="middle" fill="#ff6b9d" font-size="16">Add your photo</text>
                </svg>
            `);
    }

    modalCaption.textContent = caption;
    galleryModal.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

modalClose.addEventListener("click", closeModal);
galleryModal.addEventListener("click", (e) => {
  if (e.target === galleryModal) {
    closeModal();
  }
});

function closeModal() {
  galleryModal.classList.remove("active");
  document.body.style.overflow = "";
}

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && galleryModal.classList.contains("active")) {
    closeModal();
  }
});

// ==================== LOVE LETTER ANIMATION ====================
envelope.addEventListener("click", openLetter);

function openLetter() {
  envelope.classList.add("opened");
  letterPaper.classList.add("visible");

  // Animate letter lines one by one
  letterLines.forEach((line, index) => {
    setTimeout(() => {
      line.classList.add("visible");
    }, index * 600);
  });
}

// ==================== YES BUTTON - CELEBRATION ====================
yesBtn.addEventListener("click", () => {
  // Hide question container
  questionContainer.style.display = "none";

  // Show celebration message
  celebrationMessage.classList.add("visible");

  // Start celebration effects
  startCelebration();
});

function startCelebration() {
  // Create confetti burst
  for (let i = 0; i < 100; i++) {
    setTimeout(() => createConfetti(), i * 30);
  }

  // Create floating celebration hearts
  for (let i = 0; i < 30; i++) {
    setTimeout(() => createCelebrationHeart(), i * 100);
  }

  // Continue celebration
  setInterval(() => {
    for (let i = 0; i < 5; i++) {
      createConfetti();
    }
  }, 500);
}

function createConfetti() {
  const confetti = document.createElement("div");
  confetti.className = "confetti";
  confetti.style.left = Math.random() * 100 + "%";
  confetti.style.backgroundColor =
    config.confettiColors[
      Math.floor(Math.random() * config.confettiColors.length)
    ];
  confetti.style.width = Math.random() * 10 + 5 + "px";
  confetti.style.height = Math.random() * 10 + 5 + "px";
  confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
  confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

  // Random shapes
  if (Math.random() > 0.5) {
    confetti.style.borderRadius = "50%";
  }

  celebrationEffects.appendChild(confetti);

  setTimeout(() => confetti.remove(), 4000);
}

function createCelebrationHeart() {
  const heart = document.createElement("span");
  heart.className = "celebration-heart";
  heart.textContent =
    config.heartEmojis[Math.floor(Math.random() * config.heartEmojis.length)];
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = Math.random() * 30 + 20 + "px";
  heart.style.animationDuration = Math.random() * 2 + 2 + "s";

  celebrationEffects.appendChild(heart);

  setTimeout(() => heart.remove(), 4000);
}

// ==================== NO BUTTON - PLAYFUL BEHAVIOR ====================
noBtn.addEventListener("click", handleNoClick);

function handleNoClick() {
  noClickCount++;

  // Change button text
  const textIndex = Math.min(noClickCount, config.noButtonTexts.length - 1);
  noBtn.textContent = config.noButtonTexts[textIndex];

  // YES button grows larger with each NO click - will eventually cover NO button
  const yesScale = 1 + noClickCount * 0.25; // Grows by 25% each click
  const maxYesScale = 3; // Maximum 3x size
  const finalYesScale = Math.min(yesScale, maxYesScale);

  yesBtn.style.transform = `scale(${finalYesScale})`;
  yesBtn.style.zIndex = "100"; // Ensure YES is above NO

  // Add growing glow effect to YES
  const glowIntensity = 20 + noClickCount * 15;
  yesBtn.style.boxShadow = `0 0 ${glowIntensity}px rgba(212, 165, 116, 0.8), 0 0 ${glowIntensity * 2}px rgba(196, 69, 105, 0.4)`;

  // NO button shrinks and fades
  const noScale = Math.max(1 - noClickCount * 0.1, 0.3); // Shrinks to 30%
  const noOpacity = Math.max(1 - noClickCount * 0.12, 0.1); // Fades to 10%
  noBtn.style.transform = `scale(${noScale})`;
  noBtn.style.opacity = noOpacity;
  noBtn.style.zIndex = "1";

  // Add cute wiggle to NO button
  noBtn.style.animation = "cuteWiggle 0.5s ease";
  setTimeout(() => {
    noBtn.style.animation = "";
  }, 500);

  // After enough clicks, make NO button unclickable
  if (noClickCount >= 6) {
    noBtn.style.pointerEvents = "none";
    noBtn.style.opacity = "0";
  }
}

// Add shake animation to styles dynamically
const shakeStyle = document.createElement("style");
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-10px); }
        40% { transform: translateX(10px); }
        60% { transform: translateX(-10px); }
        80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(shakeStyle);

// ==================== DAY COUNTER ====================
function updateDayCounter() {
  const daysCountEl = document.getElementById("daysCount");
  if (daysCountEl) {
    const today = new Date();
    const diffTime = Math.abs(today - config.relationshipStartDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Animate counter
    animateCounter(daysCountEl, diffDays);
  }
}

function animateCounter(element, target) {
  let current = 0;
  const increment = Math.ceil(target / 50);
  const interval = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(interval);
    } else {
      element.textContent = current;
    }
  }, 30);
}

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      // Trigger specific animations based on section
      if (entry.target.id === "final") {
        updateDayCounter();
      }
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll("section").forEach((section) => {
  sectionObserver.observe(section);
});

// ==================== INITIALIZE ====================
document.addEventListener("DOMContentLoaded", () => {
  // Hide loading screen after a short delay
  setTimeout(() => {
    loadingScreen.classList.add("hidden");
  }, 2000);

  // Start floating hearts
  startFloatingHearts();

  // Initial scroll animation check
  handleScrollAnimations();

  // Scroll event listener
  window.addEventListener("scroll", handleScrollAnimations);

  // Check if day counter section is visible
  updateDayCounter();

  // ==================== CURSOR HEART TRAIL ====================
  let lastTrailTime = 0;
  document.addEventListener("mousemove", (e) => {
    // Move custom cursor
    document.body.style.setProperty("--cursor-x", e.clientX + "px");
    document.body.style.setProperty("--cursor-y", e.clientY + "px");
    document.documentElement.style.setProperty("--cx", e.clientX + "px");
    document.documentElement.style.setProperty("--cy", e.clientY + "px");

    // Position body::after as cursor
    document.body.style.cssText += `--cursor-x:${e.clientX}px;--cursor-y:${e.clientY}px;`;

    // Throttle trail creation
    const now = Date.now();
    if (now - lastTrailTime < 80) return;
    lastTrailTime = now;

    const heart = document.createElement("span");
    heart.className = "cursor-heart";
    heart.textContent =
      config.heartEmojis[Math.floor(Math.random() * config.heartEmojis.length)];
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    heart.style.fontSize = Math.random() * 10 + 10 + "px";
    cursorTrail.appendChild(heart);

    setTimeout(() => heart.remove(), 1000);
  });

  // ==================== CUSTOM CURSOR ====================
  const style = document.createElement("style");
  style.textContent = `
    body::after {
      left: var(--cursor-x, -100px);
      top: var(--cursor-y, -100px);
    }
  `;
  document.head.appendChild(style);

  // ==================== SECTION SPARKLE CANVASES ====================
  if (window.innerWidth > 768) {
    sectionSparkleCanvases.forEach((canvas) => {
      const section = canvas.parentElement;
      const ctx = canvas.getContext("2d");

      function resizeCanvas() {
        canvas.width = section.offsetWidth;
        canvas.height = section.offsetHeight;
      }
      resizeCanvas();

      const sparkles = [];
      const sparkleCount = 35;

      function createSparkle() {
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 8 + 4,
          opacity: Math.random(),
          fadeSpeed: Math.random() * 0.015 + 0.005,
          growing: Math.random() > 0.5,
        };
      }

      for (let i = 0; i < sparkleCount; i++) {
        sparkles.push(createSparkle());
      }

      function animateSparkles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        sparkles.forEach((s) => {
          if (s.growing) {
            s.opacity += s.fadeSpeed;
            if (s.opacity >= 1) s.growing = false;
          } else {
            s.opacity -= s.fadeSpeed;
            if (s.opacity <= 0) {
              s.growing = true;
              s.x = Math.random() * canvas.width;
              s.y = Math.random() * canvas.height;
              s.size = Math.random() * 8 + 4;
            }
          }

          ctx.save();
          ctx.globalAlpha = s.opacity;
          ctx.shadowColor = "#c44569";
          ctx.shadowBlur = s.size * 2;
          ctx.fillStyle = "#c44569";
          ctx.beginPath();
          const spikes = 4;
          const outerRadius = s.size;
          const innerRadius = s.size * 0.35;
          for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (i * Math.PI) / spikes - Math.PI / 2;
            const x = s.x + Math.cos(angle) * radius;
            const y = s.y + Math.sin(angle) * radius;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });

        requestAnimationFrame(animateSparkles);
      }

      animateSparkles();

      window.addEventListener("resize", resizeCanvas);
    });
  }

  // ==================== LANDING PARTICLES ====================
  if (landingParticles) {
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement("div");
      particle.className = "landing-particle";
      particle.style.left = Math.random() * 100 + "%";
      particle.style.animationDuration = Math.random() * 10 + 8 + "s";
      particle.style.animationDelay = Math.random() * 5 + "s";
      particle.style.width = Math.random() * 4 + 2 + "px";
      particle.style.height = particle.style.width;
      landingParticles.appendChild(particle);
    }
  }

  // ==================== FLOATING ORBS (Gallery) ====================
  const galleryOrbs = document.getElementById("galleryOrbs");
  if (galleryOrbs) {
    const galleryOrbGradients = [
      "radial-gradient(circle at 30% 30%, rgba(225, 172, 172, 0.9) 0%, rgba(196,69,105,0.4) 50%, transparent 70%)",
      "radial-gradient(circle at 30% 30%, rgba(241, 216, 175, 0.9) 0%, rgba(212,165,116,0.4) 50%, transparent 70%)",
      "radial-gradient(circle at 30% 30%, rgba(255,182,193,0.8) 0%, rgba(146,43,74,0.3) 50%, transparent 70%)",
      "radial-gradient(circle at 30% 30%, rgba(223, 182, 162, 0.9) 0%, rgba(196,69,105,0.3) 50%, transparent 70%)",
    ];
    for (let i = 0; i < 15; i++) {
      const orb = document.createElement("div");
      orb.className = "love-orb";
      const size = Math.random() * 50 + 20;
      orb.style.width = size + "px";
      orb.style.height = size + "px";
      orb.style.left = Math.random() * 100 + "%";
      orb.style.bottom = -(Math.random() * 50) + "px";
      orb.style.background =
        galleryOrbGradients[
          Math.floor(Math.random() * galleryOrbGradients.length)
        ];
      orb.style.animationDuration = Math.random() * 10 + 8 + "s";
      orb.style.animationDelay = Math.random() * 8 + "s";
      orb.style.boxShadow = "0 0 " + size * 0.5 + "px rgba(196,69,105,0.2)";
      galleryOrbs.appendChild(orb);
    }
  }

  // ==================== FLOATING ORBS (Question) ====================
  const floatingOrbs = document.getElementById("floatingOrbs");
  if (floatingOrbs) {
    const orbGradients = [
      "radial-gradient(circle at 30% 30%, rgba(255,200,200,0.9) 0%, rgba(196,69,105,0.4) 50%, transparent 70%)",
      "radial-gradient(circle at 30% 30%, rgba(247,231,206,0.9) 0%, rgba(212,165,116,0.4) 50%, transparent 70%)",
      "radial-gradient(circle at 30% 30%, rgba(255,182,193,0.8) 0%, rgba(146,43,74,0.3) 50%, transparent 70%)",
      "radial-gradient(circle at 30% 30%, rgba(252,228,216,0.9) 0%, rgba(196,69,105,0.3) 50%, transparent 70%)",
    ];
    for (let i = 0; i < 15; i++) {
      const orb = document.createElement("div");
      orb.className = "love-orb";
      const size = Math.random() * 50 + 20;
      orb.style.width = size + "px";
      orb.style.height = size + "px";
      orb.style.left = Math.random() * 100 + "%";
      orb.style.bottom = -(Math.random() * 50) + "px";
      orb.style.background =
        orbGradients[Math.floor(Math.random() * orbGradients.length)];
      orb.style.animationDuration = Math.random() * 10 + 8 + "s";
      orb.style.animationDelay = Math.random() * 8 + "s";
      orb.style.boxShadow = "0 0 " + size * 0.5 + "px rgba(196,69,105,0.2)";
      floatingOrbs.appendChild(orb);
    }
  }

  // ==================== GALLERY STAGGER ANIMATION ====================
  const galleryObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const items = entry.target.querySelectorAll(".gallery-item");
          items.forEach((item) => {
            item.classList.add("animate-in");
          });
          galleryObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 },
  );

  const galleryGrid = document.querySelector(".gallery-grid");
  if (galleryGrid) galleryObserver.observe(galleryGrid);

  // ==================== PARALLAX ON SCROLL ====================
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const landing = document.querySelector(".landing-content");
    if (landing) {
      const landingRect = document
        .querySelector(".landing")
        .getBoundingClientRect();
      if (landingRect.bottom > 0) {
        landing.style.transform = `translateY(${scrolled * 0.3}px)`;
        landing.style.opacity = 1 - scrolled / (window.innerHeight * 0.8);
      }
    }
  });

  console.log("💕 Valentine's Day Website Loaded! 💕");
});

// ==================== CUSTOMIZATION HELPER ====================
/*
 * To customize this website:
 *
 * 1. RELATIONSHIP DATE:
 *    Change config.relationshipStartDate to your special date
 *    Example: new Date(2023, 5, 15) for June 15, 2023
 *    Note: Months are 0-indexed (0 = January, 11 = December)
 *
 * 2. PHOTOS:
 *    Replace gallery placeholders with your actual images:
 *    <img src="your-photo.jpg" alt="Description">
 *
 * 3. TIMELINE:
 *    Update dates, titles, and descriptions in index.html
 *
 * 4. LOVE LETTER:
 *    Edit the letter content in the #letterPaper section
 *
 * 5. MUSIC:
 *    Add your romantic music file to the assets folder
 *    and update the <source> in index.html
 *
 * 6. NAMES:
 *    Update the signature section with your names
 */
