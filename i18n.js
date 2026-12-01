(function () {
  const validLanguages = ["kk", "ru", "en"];
  const storageKey = "site_lang";
  const titleKeys = {
    home: "pageHomeTitle",
    education: "pageEducationTitle",
    projects: "pageProjectsTitle",
    certificates: "pageCertificatesTitle",
    about: "pageAboutTitle",
    "404": "page404Title"
  };
  const descriptionKeys = {
    home: "metaHomeDescription",
    education: "metaEducationDescription",
    projects: "metaProjectsDescription",
    certificates: "metaCertificatesDescription",
    about: "metaAboutDescription",
    "404": "meta404Description"
  };

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(storageKey);
      return validLanguages.includes(saved) ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function saveLanguage(language) {
    try {
      localStorage.setItem(storageKey, language);
    } catch (error) {
      // The language switch remains available for the current page.
    }
  }

  function setLanguage(language) {
    if (!validLanguages.includes(language) || typeof CONTENT === "undefined") return;

    const dictionary = CONTENT[language];
    document.documentElement.lang = language;

    document.querySelectorAll(".brand-name, .footer-name").forEach((element) => {
      element.textContent = dictionary.personName;
    });

    const copyrightYear = document.querySelector(".footer-bottom .current-year");
    if (copyrightYear && copyrightYear.nextSibling &&
      copyrightYear.nextSibling.nodeType === Node.TEXT_NODE) {
      copyrightYear.nextSibling.nodeValue = " " + dictionary.personName;
    }

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = dictionary[element.dataset.i18n];
      if (value !== undefined) element.textContent = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const value = dictionary[element.dataset.i18nAria];
      if (value !== undefined) element.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      const value = dictionary[element.dataset.i18nTitle];
      if (value !== undefined) element.setAttribute("title", value);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const value = dictionary[element.dataset.i18nPlaceholder];
      if (value !== undefined) element.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const value = dictionary[element.dataset.i18nAlt];
      if (value !== undefined) element.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    });

    const page = document.body.dataset.page;
    const pageTitleKey = titleKeys[page];
    if (pageTitleKey && dictionary[pageTitleKey]) document.title = dictionary[pageTitleKey];

    const descriptionKey = descriptionKeys[page];
    if (descriptionKey && dictionary[descriptionKey]) {
      let description = document.querySelector('meta[name="description"]');
      if (!description) {
        description = document.createElement("meta");
        description.setAttribute("name", "description");
        document.head.appendChild(description);
      }
      description.setAttribute("content", dictionary[descriptionKey]);
    }

    document.querySelectorAll("[data-page-link]").forEach((link) => {
      if (link.dataset.pageLink === page) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    saveLanguage(language);
    document.dispatchEvent(new CustomEvent("languagechange", { detail: { language } }));
  }

  function initLanguage() {
    setLanguage(getSavedLanguage() || "en");
    document.querySelectorAll("[data-lang]").forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });
  }

  window.i18n = { setLanguage, initLanguage, getSavedLanguage };
  initLanguage();
})();
