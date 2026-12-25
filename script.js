const socialProfiles = [
  { name: "LinkedIn", href: "https://hu.linkedin.com/in/l%C3%A1szl%C3%B3-b%C3%A1tai-64003a2b0" },
  { name: "Instagram", href: "https://www.instagram.com/b_laszlo_2/" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100095124364205" },
];

const languageButton = document.querySelector("#language-toggle");
const menuButton = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const navLinks = [...document.querySelectorAll(".primary-nav a")];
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

function initializeRevealStates() {
  document.querySelectorAll(".reveal").forEach((target) => target.classList.add("is-visible"));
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
      card.style.setProperty("--spot-x", `${(x / bounds.width * 100).toFixed(1)}%`);
      card.style.setProperty("--spot-y", `${(y / bounds.height * 100).toFixed(1)}%`);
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
      button.style.setProperty("--mag-x", `${(x * 0.3125).toFixed(3)}rem`);
      button.style.setProperty("--mag-y", `${(y * 0.25).toFixed(3)}rem`);
    });
    button.addEventListener("pointerleave", () => {
      button.style.setProperty("--mag-x", "0rem");
      button.style.setProperty("--mag-y", "0rem");
    });
  });

  const hero = document.querySelector(".hero");
  hero?.addEventListener("pointermove", (event) => {
    if (reduceMotion.matches) return;
    const bounds = hero.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left - bounds.width / 2) * -0.035;
    const offsetY = (event.clientY - bounds.top - bounds.height / 2) * -0.035;
    hero.style.setProperty("--hero-x", `${(offsetX / 16).toFixed(3)}rem`);
    hero.style.setProperty("--hero-y", `${(offsetY / 16).toFixed(3)}rem`);
  });
  hero?.addEventListener("pointerleave", () => {
    hero.style.setProperty("--hero-x", "0rem");
    hero.style.setProperty("--hero-y", "0rem");
  });
}

const copiedEmail = "lbatai626@gmail.com";
const copyToast = document.querySelector("#copy-toast");
let copyToastTimer;

async function copyEmailToClipboard() {
  try {
    await navigator.clipboard.writeText(copiedEmail);
    return true;
  } catch {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = copiedEmail;
    temporaryInput.readOnly = true;
    temporaryInput.tabIndex = -1;
    temporaryInput.setAttribute("aria-hidden", "true");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.left = "-999rem";
    temporaryInput.style.opacity = "0";
    document.body.append(temporaryInput);
    temporaryInput.select();
    const copied = document.execCommand("copy");
    temporaryInput.remove();
    return copied;
  }
}

document.querySelectorAll(".copy-email").forEach((button) => {
  button.addEventListener("click", async () => {
    let copied = false;
    try {
      copied = await copyEmailToClipboard();
    } catch {
      copied = false;
    }

    copyToast.textContent = copied ? "Email copied" : `Copy failed · ${copiedEmail}`;
    copyToast.classList.add("is-visible");
    window.clearTimeout(copyToastTimer);
    copyToastTimer = window.setTimeout(() => copyToast.classList.remove("is-visible"), 2400);
  });
});

function setMenuOpen(isOpen) {
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  primaryNav.classList.toggle("is-open", isOpen);
}

document.documentElement.classList.add("js");
document.querySelector("#year").textContent = String(new Date().getFullYear());
renderSocialLinks();
initializeRevealStates();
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
  });
  navLinks.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (section) sectionObserver.observe(section);
  });
}
