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

function observeReveals() {
  const targets = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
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

