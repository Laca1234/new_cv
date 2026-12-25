const languageButton = document.querySelector("#privacy-language");
const pages = [...document.querySelectorAll("[data-privacy-language]")];
const translatedLabels = [...document.querySelectorAll("[data-en][data-hu]")];
let language = "en";

languageButton.addEventListener("click", () => {
  language = language === "en" ? "hu" : "en";
  document.documentElement.lang = language;
  pages.forEach((page) => {
    page.hidden = page.dataset.privacyLanguage !== language;
  });
  translatedLabels.forEach((node) => {
    node.textContent = node.dataset[language];
  });
  languageButton.textContent = language === "en" ? "HU" : "EN";
  languageButton.setAttribute(
    "aria-label",
    language === "en" ? "Switch language to Hungarian" : "Váltás angol nyelvre"
  );
  document.title = language === "en"
    ? "Privacy & Legal | Bátai László"
    : "Adatvédelem és jogi információk | Bátai László";
});

