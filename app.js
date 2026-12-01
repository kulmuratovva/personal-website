(function () {
  const themeStorageKey = "site_theme";
  const recipient = "anelkulmuratovaaa@gmail.com";
  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const themeLabel = themeToggle ? themeToggle.querySelector("[data-i18n]") : null;
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(themeStorageKey);
      return saved === "light" || saved === "dark" ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
      // Theme selection still works when storage is unavailable.
    }
  }

  function preferredTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateThemeControl(theme) {
    if (!themeToggle) return;
    const isDark = theme === "dark";
    const language = document.documentElement.lang;
    const dictionary = typeof CONTENT !== "undefined" ? CONTENT[language] : null;

    themeToggle.setAttribute("aria-pressed", String(isDark));
    if (dictionary) {
      const labelKey = isDark ? "themeToggleToLightAria" : "themeToggleAria";
      if (dictionary[labelKey]) themeToggle.setAttribute("aria-label", dictionary[labelKey]);
      if (themeLabel) themeLabel.textContent = isDark ? dictionary.themeDark : dictionary.themeLight;
    }
  }

  function setTheme(theme, persist) {
    const selected = theme === "dark" ? "dark" : "light";
    root.dataset.theme = selected;
    if (themeColorMeta) themeColorMeta.setAttribute("content", selected === "dark" ? "#0F172A" : "#F8FAFC");
    updateThemeControl(selected);
    if (persist) saveTheme(selected);
  }

  function initTheme() {
    setTheme(getSavedTheme() || preferredTheme(), false);
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
      });
    }
    document.addEventListener("languagechange", () => updateThemeControl(root.dataset.theme));
  }

  function closeMenu() {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }

  function initNavigation() {
    if (!menuToggle || !primaryNav) return;

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || menuToggle.getAttribute("aria-expanded") !== "true") return;
      closeMenu();
      menuToggle.focus();
    });

    document.addEventListener("click", (event) => {
      if (menuToggle.getAttribute("aria-expanded") !== "true") return;
      if (primaryNav.contains(event.target) || menuToggle.contains(event.target)) return;
      closeMenu();
    });
  }

  function initScrollReveal() {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!elements.length) return;

    const reducedMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reducedMotion) {
      elements.forEach((element) => element.classList.add("is-revealed"));
      return;
    }

    let observer;
    try {
      observer = new IntersectionObserver((entries, activeObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          activeObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    } catch (error) {
      elements.forEach((element) => element.classList.add("is-revealed"));
      return;
    }

    document.documentElement.classList.add("reveal-enabled");
    try {
      elements.forEach((element) => observer.observe(element));
    } catch (error) {
      document.documentElement.classList.remove("reveal-enabled");
      elements.forEach((element) => element.classList.add("is-revealed"));
    }
  }

  function initLocalImages() {
    document.querySelectorAll("[data-local-image]").forEach((image) => {
      const source = image.dataset.localImage;
      if (!source || !image.hasAttribute("data-image-ready")) return;

      image.addEventListener("load", () => {
        image.classList.add("is-loaded");
        const frame = image.closest(".portrait-frame, .topic-visual");
        if (frame) frame.classList.add("has-local-image");
      }, { once: true });
      image.addEventListener("error", () => {
        image.classList.remove("is-loaded");
      }, { once: true });
      image.src = source;
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const fields = [
      { input: form.elements.name, error: document.getElementById("name-error"), type: "required" },
      { input: form.elements.email, error: document.getElementById("email-error"), type: "email" },
      { input: form.elements.message, error: document.getElementById("message-error"), type: "required" }
    ];
    const status = document.getElementById("form-status");
    const resultLink = document.getElementById("mailto-result");
    let submitted = false;
    let validSubmission = false;

    function currentText(key) {
      const language = document.documentElement.lang;
      const dictionary = typeof CONTENT !== "undefined" ? CONTENT[language] : null;
      return dictionary && dictionary[key] ? dictionary[key] : "";
    }

    function validateField(field) {
      const value = field.input.value.trim();
      let errorKey = "";
      if (!value) errorKey = "formRequiredError";
      else if (field.type === "email" && !field.input.validity.valid) errorKey = "formEmailError";

      field.input.setAttribute("aria-invalid", String(Boolean(errorKey)));
      field.error.textContent = errorKey ? currentText(errorKey) : "";
      field.error.hidden = !errorKey;
      return !errorKey;
    }

    fields.forEach((field) => {
      field.input.addEventListener("input", () => {
        if (field.input.hasAttribute("aria-invalid")) validateField(field);
        if (validSubmission) {
          validSubmission = false;
          resultLink.hidden = true;
          status.textContent = "";
        }
      });
    });

    document.addEventListener("languagechange", () => {
      if (!submitted) return;
      if (validSubmission) {
        status.textContent = currentText("formSuccess");
      } else {
        fields.forEach((field) => {
          if (field.input.hasAttribute("aria-invalid")) validateField(field);
        });
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitted = true;
      validSubmission = false;
      const results = fields.map(validateField);
      const firstInvalid = fields.find((field, index) => !results[index]);
      if (firstInvalid) {
        firstInvalid.input.focus();
        status.textContent = "";
        resultLink.hidden = true;
        return;
      }

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();
      const subject = "Portfolio inquiry from " + name;
      const body = "From: " + name + "\nEmail: " + email + "\n\n" + message;
      resultLink.href = "mailto:" + recipient +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      resultLink.hidden = false;
      validSubmission = true;
      status.textContent = currentText("formSuccess");
      resultLink.focus();
    });
  }

  function initFooterYear() {
    document.querySelectorAll(".current-year").forEach((element) => {
      element.textContent = String(new Date().getFullYear());
    });
  }

  initTheme();
  initNavigation();
  initScrollReveal();
  initLocalImages();
  initContactForm();
  initFooterYear();
})();
