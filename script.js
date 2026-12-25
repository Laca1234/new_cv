const socialProfiles = [
  { name: "LinkedIn", href: "https://hu.linkedin.com/in/l%C3%A1szl%C3%B3-b%C3%A1tai-64003a2b0" },
  { name: "Instagram", href: "https://www.instagram.com/b_laszlo_2/" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100095124364205" },
];

const languageButton = document.querySelector("#language-toggle");
const menuButton = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const navLinks = [...document.querySelectorAll(".primary-nav a")];
const scrollProgressBar = document.querySelector("#scroll-progress-bar");
let language = "en";

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-hu]").forEach((node) => {
    node.textContent = node.dataset[language];
  });
  languageButton.textContent = language === "en" ? "HU" : "EN";
  languageButton.setAttribute(
    "aria-label",
    language === "en" ? "Switch language to Hungarian" : "Váltás angol nyelvre"
  );
  document.title = language === "en"
    ? "Bátai László | Software Developer Portfolio"
    : "Bátai László | Szoftverfejlesztői portfólió";
}

function renderSocialLinks() {
  const container = document.querySelector("#social-links");
  socialProfiles.forEach((profile) => {
    const link = document.createElement("a");
    link.className = "social-link";
    link.href = profile.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = profile.name;
    container.append(link);
  });
}

function observeReveals() {
  const targets = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    document.documentElement.classList.add("motion-ready");
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13, rootMargin: "0px 0px -24px 0px" });
  targets.forEach((target) => observer.observe(target));
  document.documentElement.classList.add("motion-ready");
}

function initializeScrollMotion() {
  const driftItems = [...document.querySelectorAll("[data-scroll-drift]")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frameRequested = false;

  function updateScrollMotion() {
    frameRequested = false;
    const scrollRoot = document.scrollingElement || document.documentElement;
    const scrollableDistance = scrollRoot.scrollHeight - window.innerHeight;
    const progress = scrollableDistance > 0 ? scrollRoot.scrollTop / scrollableDistance : 0;
    scrollProgressBar?.style.setProperty("transform", `scaleX(${Math.min(1, Math.max(0, progress))})`);
    document.querySelector(".site-header")?.classList.toggle("is-scrolled", scrollRoot.scrollTop > 12);

    if (reduceMotion.matches) {
      driftItems.forEach((item) => item.style.setProperty("--scroll-drift-y", "0px"));
      return;
    }

    const viewportCenter = window.innerHeight * 0.52;
    driftItems.forEach((item) => {
      const bounds = item.getBoundingClientRect();
      if (bounds.bottom < -window.innerHeight || bounds.top > window.innerHeight * 2) {
        item.style.setProperty("--scroll-drift-y", "0px");
        return;
      }
      const depth = Number(item.dataset.scrollDrift) || 0;
      const distanceFromCenter = viewportCenter - (bounds.top + bounds.height / 2);
      const offset = Math.max(-28, Math.min(28, distanceFromCenter * depth));
      item.style.setProperty("--scroll-drift-y", `${offset.toFixed(1)}px`);
    });
  }

  function requestScrollMotion() {
    if (!frameRequested) {
      frameRequested = true;
      window.requestAnimationFrame(updateScrollMotion);
    }
  }

  window.addEventListener("scroll", requestScrollMotion, { passive: true });
  window.addEventListener("resize", requestScrollMotion, { passive: true });
  reduceMotion.addEventListener?.("change", requestScrollMotion);
  requestScrollMotion();
}

function initializePointerMotion() {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!finePointer.matches || reduceMotion.matches) return;

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (reduceMotion.matches) return;
      const bounds = card.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const relativeX = x / bounds.width - 0.5;
      const relativeY = y / bounds.height - 0.5;
      card.style.setProperty("--spot-x", `${x}px`);
      card.style.setProperty("--spot-y", `${y}px`);
      card.style.setProperty("--tilt-x", `${(-relativeY * 2.2).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(relativeX * 2.2).toFixed(2)}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });

  document.querySelectorAll(".header-cta, .button").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      if (reduceMotion.matches) return;
      const bounds = button.getBoundingClientRect();
      const x = (event.clientX - bounds.left - bounds.width / 2) / bounds.width;
      const y = (event.clientY - bounds.top - bounds.height / 2) / bounds.height;
      button.style.setProperty("--mag-x", `${(x * 5).toFixed(1)}px`);
      button.style.setProperty("--mag-y", `${(y * 4).toFixed(1)}px`);
    });
    button.addEventListener("pointerleave", () => {
      button.style.setProperty("--mag-x", "0px");
      button.style.setProperty("--mag-y", "0px");
    });
  });

  const hero = document.querySelector(".hero");
  hero?.addEventListener("pointermove", (event) => {
    if (reduceMotion.matches) return;
    const bounds = hero.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left - bounds.width / 2) * -0.035;
    const offsetY = (event.clientY - bounds.top - bounds.height / 2) * -0.035;
    hero.style.setProperty("--hero-x", `${offsetX.toFixed(1)}px`);
    hero.style.setProperty("--hero-y", `${offsetY.toFixed(1)}px`);
  });
  hero?.addEventListener("pointerleave", () => {
    hero.style.setProperty("--hero-x", "0px");
    hero.style.setProperty("--hero-y", "0px");
  });
}

function setMenuOpen(isOpen) {
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  primaryNav.classList.toggle("is-open", isOpen);
}

document.documentElement.classList.add("js");
document.querySelector("#year").textContent = String(new Date().getFullYear());
renderSocialLinks();
observeReveals();
initializeScrollMotion();
initializePointerMotion();

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

languageButton.addEventListener("click", () => {
  applyLanguage(language === "en" ? "hu" : "en");
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.hash === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-38% 0px -55% 0px" });
  navLinks.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (section) sectionObserver.observe(section);
  });
}
