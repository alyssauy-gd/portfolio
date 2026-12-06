const sections = document.querySelectorAll("main section");
const links = document.querySelectorAll(".nav-links a, .logo");

//Scroll to the section when a nav link is clicked
links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

//Highlight the nav link of the section in view
const navLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`,
          );
        });
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" },
);

sections.forEach((section) => {
  observer.observe(section);
});

const images = [...document.querySelectorAll(".gallery img")];
const lightbox = document.querySelector("#lightbox");
const lightboxImg = lightbox.querySelector("img");
let current = 0;

function show(index) {
  current = (index + images.length) % images.length; // wraps around
  lightboxImg.src = images[current].src;
  lightboxImg.alt = images[current].alt;
}

images.forEach((img, i) => {
  img.addEventListener("click", () => {
    show(i);
    lightbox.showModal();
  });
});

lightbox
  .querySelector(".lb-next")
  .addEventListener("click", () => show(current + 1));
lightbox
  .querySelector(".lb-prev")
  .addEventListener("click", () => show(current - 1));
lightbox
  .querySelector(".lb-close")
  .addEventListener("click", () => lightbox.close());

// Click the dark area around the image to close
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});

// Arrow keys (Esc closes on its own)
document.addEventListener("keydown", (e) => {
  if (!lightbox.open) return;
  if (e.key === "ArrowRight") show(current + 1);
  if (e.key === "ArrowLeft") show(current - 1);
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  const label = btn.textContent.trim();
  let timer;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copied!";
    } catch {
      btn.textContent = "Couldn't copy";
    }

    clearTimeout(timer);
    timer = setTimeout(() => (btn.textContent = label), 1500);
  });
});

const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-links");

function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
}

toggle.addEventListener("click", () => {
  setMenu(!menu.classList.contains("open"));
});

// Close after picking a link
links.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

let startX = 0;
let startY = 0;
let tracking = false;

lightbox.addEventListener(
  "touchstart",
  (e) => {
    tracking = e.touches.length === 1; // ignore pinch zoom
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  },
  { passive: true },
);

lightbox.addEventListener("touchend", (e) => {
  if (!tracking) return;
  tracking = false;

  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;

  // only count clear horizontal swipes
  if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;

  show(dx < 0 ? current + 1 : current - 1);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  },
  { rootMargin: "0px 0px -10% 0px" },
);

sections.forEach((section) => {
  section.classList.add("reveal");
  revealObserver.observe(section);
});
