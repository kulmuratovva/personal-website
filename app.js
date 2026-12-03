(function () {
  const themeStorageKey = "site_theme";
  const recipient = "anelkulmuratovaaa@gmail.com";
  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");

  function initHomeHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header || document.body.dataset.page !== "home") return;

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  initHomeHeaderScroll();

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
    const themeIcons = themeToggle.querySelectorAll(".theme-icon");
    const themeIcon = themeIcons.length ? themeIcons[0] : null;

    themeIcons.forEach((icon, index) => {
      if (index > 0) icon.remove();
    });
    const themeLabel = themeToggle.querySelector("[data-i18n]");
    if (themeLabel) themeLabel.remove();

    if (themeIcon) {
      const svgNamespace = "http://www.w3.org/2000/svg";
      themeIcon.replaceChildren();
      if (isDark) {
        const sun = document.createElementNS(svgNamespace, "circle");
        sun.setAttribute("cx", "12");
        sun.setAttribute("cy", "12");
        sun.setAttribute("r", "3.25");
        themeIcon.appendChild(sun);
        const rays = document.createElementNS(svgNamespace, "path");
        rays.setAttribute("d", "M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42");
        themeIcon.appendChild(rays);
      } else {
        const moon = document.createElementNS(svgNamespace, "path");
        moon.setAttribute("d", "M20 15.2A8.5 8.5 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z");
        themeIcon.appendChild(moon);
      }
    }

    themeToggle.setAttribute("aria-pressed", String(isDark));
    if (dictionary) {
      const labelKey = isDark ? "themeToggleToLightAria" : "themeToggleAria";
      if (dictionary[labelKey]) {
        themeToggle.setAttribute("aria-label", dictionary[labelKey]);
        themeToggle.setAttribute("title", dictionary[labelKey]);
      }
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
    document.querySelectorAll("[data-local-image], .project-shot img").forEach((image) => {
      const source = image.dataset.localImage || image.getAttribute("src");
      if (!source) return;
      const frame = image.closest(".home-hero, .portrait-frame, .topic-visual, .education-hero, .education-photo-frame, .certificate-preview, .project-shot");
      let resolved = false;

      function imageLoaded() {
        if (resolved) return;
        resolved = true;
        image.classList.add("is-loaded");
        if (frame) {
          frame.classList.add("has-local-image");
          frame.classList.remove("is-missing");
        }
        const topic = image.closest(".topic-visual");
        const previewLink = topic && topic.querySelector("[data-preview-link]");
        if (previewLink) previewLink.href = source;
      }

      function imageMissing() {
        if (resolved) return;
        resolved = true;
        image.classList.remove("is-loaded");
        if (frame) {
          frame.classList.remove("has-local-image");
          frame.classList.add("is-missing");
        }
      }

      image.addEventListener("load", imageLoaded, { once: true });
      image.addEventListener("error", imageMissing, { once: true });
      if (image.getAttribute("src") !== source) image.src = source;
      if (image.complete) {
        if (image.naturalWidth > 0) imageLoaded();
        else imageMissing();
      }
    });
  }

  function initProjectCarousels() {
    const languageChange = () => {
      const dictionary = typeof CONTENT !== "undefined" ? CONTENT[document.documentElement.lang] : null;
      document.querySelectorAll("[data-project-carousel]").forEach((carousel) => {
        const slides = Array.from(carousel.querySelectorAll(".project-shot"));
        const position = carousel.querySelector("[data-carousel-position]");
        const currentIndex = slides.findIndex((slide) => !slide.hidden);
        if (!position || currentIndex < 0) return;
        const template = dictionary && dictionary.projectSlidePosition
          ? dictionary.projectSlidePosition
          : "{current} / {total}";
        position.textContent = template
          .replace("{current}", String(currentIndex + 1))
          .replace("{total}", String(slides.length));
      });
    };

    document.querySelectorAll("[data-project-carousel]").forEach((carousel) => {
      const slides = Array.from(carousel.querySelectorAll(".project-shot"));
      const previous = carousel.querySelector("[data-carousel-prev]");
      const next = carousel.querySelector("[data-carousel-next]");
      if (!slides.length || !previous || !next) return;

      let currentIndex = Math.max(0, slides.findIndex((slide) => !slide.hidden));
      const render = () => {
        slides.forEach((slide, index) => {
          slide.hidden = index !== currentIndex;
        });
        previous.disabled = slides.length < 2;
        next.disabled = slides.length < 2;
        languageChange();
      };

      previous.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        render();
      });
      next.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % slides.length;
        render();
      });
      render();
    });

    document.addEventListener("languagechange", languageChange);
  }

  function initProjectLightbox() {
    const dialog = document.getElementById("project-lightbox");
    if (!dialog) return;

    const preview = dialog.querySelector("#lightbox-image");
    const caption = dialog.querySelector("#lightbox-caption");
    const fallback = dialog.querySelector("#lightbox-fallback");
    const closeButton = dialog.querySelector("[data-lightbox-close]");
    const previousButton = dialog.querySelector("[data-lightbox-prev]");
    const nextButton = dialog.querySelector("[data-lightbox-next]");
    const position = dialog.querySelector("#lightbox-position");
    let activeTrigger = null;
    let returnTrigger = null;
    let activeSlides = [];
    let activeIndex = 0;

    function currentCaption() {
      const shot = activeTrigger && activeTrigger.closest(".project-shot");
      const text = shot && shot.querySelector(".project-shot-caption");
      return text ? text.textContent : "";
    }

    function updatePosition() {
      const dictionary = typeof CONTENT !== "undefined" ? CONTENT[document.documentElement.lang] : null;
      const template = dictionary && dictionary.projectSlidePosition
        ? dictionary.projectSlidePosition
        : "{current} / {total}";
      position.textContent = template
        .replace("{current}", String(activeIndex + 1))
        .replace("{total}", String(activeSlides.length));
      previousButton.disabled = activeSlides.length < 2;
      nextButton.disabled = activeSlides.length < 2;
    }

    function renderSlide() {
      activeTrigger = activeSlides[activeIndex];
      const image = activeTrigger && activeTrigger.querySelector("img");
      updatePosition();
      if (!image) {
        preview.hidden = true;
        fallback.hidden = false;
        return;
      }

      preview.hidden = false;
      fallback.hidden = true;
      preview.src = image.currentSrc || image.src;
      preview.alt = image.alt;
      caption.textContent = currentCaption();
    }

    function moveSlide(direction) {
      if (activeSlides.length < 2) return;
      activeIndex = (activeIndex + direction + activeSlides.length) % activeSlides.length;
      renderSlide();
    }

    function resetLightbox() {
      preview.removeAttribute("src");
      preview.alt = "";
      preview.hidden = false;
      fallback.hidden = true;
      const focusTarget = returnTrigger;
      activeTrigger = null;
      returnTrigger = null;
      activeSlides = [];
      activeIndex = 0;
      position.textContent = "";
      previousButton.disabled = true;
      nextButton.disabled = true;
      if (focusTarget && focusTarget.isConnected) focusTarget.focus();
    }

    function closeLightbox() {
      if (typeof dialog.close === "function" && dialog.open) dialog.close();
      else {
        dialog.removeAttribute("open");
        dialog.removeAttribute("aria-modal");
        resetLightbox();
      }
    }

    preview.addEventListener("load", () => {
      preview.hidden = false;
      fallback.hidden = true;
    });
    preview.addEventListener("error", () => {
      preview.hidden = true;
      fallback.hidden = false;
    });
    document.querySelectorAll("[data-lightbox-trigger]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const project = trigger.closest(".project-feature");
        if (!project) return;
        activeSlides = Array.from(project.querySelectorAll("[data-lightbox-trigger]"));
        activeIndex = activeSlides.indexOf(trigger);
        if (activeIndex < 0) return;
        returnTrigger = trigger;
        renderSlide();
        if (typeof dialog.showModal === "function") dialog.showModal();
        else {
          dialog.setAttribute("open", "");
          dialog.setAttribute("aria-modal", "true");
          closeButton.focus();
        }
      });
    });
    closeButton.addEventListener("click", closeLightbox);
    previousButton.addEventListener("click", () => moveSlide(-1));
    nextButton.addEventListener("click", () => moveSlide(1));
    document.addEventListener("keydown", (event) => {
      if (!dialog.open) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveSlide(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveSlide(1);
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      }
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeLightbox();
    });
    dialog.addEventListener("close", resetLightbox);
    document.addEventListener("languagechange", () => {
      if (!activeTrigger) return;
      const image = activeTrigger.querySelector("img");
      caption.textContent = currentCaption();
      if (image) preview.alt = image.alt;
      updatePosition();
    });
  }

  function initCertificateLightbox() {
    const dialog = document.getElementById("certificate-lightbox");
    if (!dialog) return;

    const image = dialog.querySelector("#certificate-lightbox-image");
    const caption = dialog.querySelector("#certificate-lightbox-caption");
    const fallback = dialog.querySelector("#certificate-lightbox-fallback");
    const closeButton = dialog.querySelector("[data-certificate-close]");
    const zoomButton = dialog.querySelector("[data-certificate-zoom]");
    const stage = dialog.querySelector(".certificate-lightbox-stage");
    let activeTrigger = null;
    let zoomed = false;

    function renderZoom() {
      stage.classList.toggle("is-zoomed", zoomed);
      const dictionary = typeof CONTENT !== "undefined" ? CONTENT[document.documentElement.lang] : null;
      const labelKey = zoomed ? "certificateZoomOutAria" : "certificateZoomInAria";
      if (dictionary && dictionary[labelKey]) {
        zoomButton.setAttribute("aria-label", dictionary[labelKey]);
        zoomButton.setAttribute("title", dictionary[labelKey]);
      }
      zoomButton.setAttribute("aria-pressed", String(zoomed));
      const paths = zoomButton.querySelectorAll("svg path");
      if (paths.length > 1) paths[1].setAttribute("d", zoomed ? "M7.8 10.8h6" : "M10.8 7.8v6M7.8 10.8h6");
    }

    function closeLightbox() {
      if (typeof dialog.close === "function" && dialog.open) dialog.close();
      else {
        dialog.removeAttribute("open");
        if (activeTrigger) activeTrigger.focus();
        activeTrigger = null;
      }
    }

    document.querySelectorAll("[data-certificate-open]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const previewImage = trigger.querySelector("img");
        const title = trigger.closest(".certificate-card").querySelector("h2");
        if (!previewImage || !previewImage.getAttribute("src")) return;
        activeTrigger = trigger;
        image.src = previewImage.currentSrc || previewImage.src;
        image.alt = previewImage.alt;
        image.hidden = false;
        caption.textContent = title.textContent;
        fallback.hidden = true;
        zoomed = false;
        renderZoom();
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
        closeButton.focus();
      });
    });
    image.addEventListener("error", () => {
      image.hidden = true;
      fallback.hidden = false;
    });
    image.addEventListener("load", () => {
      image.hidden = false;
      fallback.hidden = true;
    });
    closeButton.addEventListener("click", closeLightbox);
    zoomButton.addEventListener("click", () => {
      zoomed = !zoomed;
      renderZoom();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dialog.open) {
        event.preventDefault();
        closeLightbox();
      }
    });
    dialog.addEventListener("close", () => {
      image.removeAttribute("src");
      image.alt = "";
      image.hidden = false;
      fallback.hidden = true;
      zoomed = false;
      renderZoom();
      if (activeTrigger) activeTrigger.focus();
      activeTrigger = null;
    });
    document.addEventListener("languagechange", () => {
      if (dialog.open) renderZoom();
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

  function initCardSpotlight() {
    document.querySelectorAll(".interest-card, .goal-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (event.clientX - rect.left) + "px");
        card.style.setProperty("--my", (event.clientY - rect.top) + "px");
      }, { passive: true });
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
  initProjectCarousels();
  initProjectLightbox();
  initCertificateLightbox();
  initContactForm();
  initCardSpotlight();
  initFooterYear();
})();


(function () {
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll progress line
  try {
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    let ticking = false;
    const update = function () {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  } catch (error) { /* decorative only */ }

  // Count-up numbers and chart bars; final values are already in the markup
  const counters = document.querySelectorAll("[data-count]");
  const charts = document.querySelectorAll(".mini-chart");
  if (reduce || !("IntersectionObserver" in window)) return;

  const format = function (value, decimals) {
    const fixed = value.toFixed(decimals);
    return decimals ? fixed : fixed.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  };
  const run = function (el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const start = performance.now();
    const step = function (now) {
      const t = Math.min(1, (now - start) / 1200);
      el.textContent = format(target * (1 - Math.pow(1 - t, 3)), decimals);
      if (t < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  };

  try {
    document.documentElement.classList.add("js-chart");
    counters.forEach(function (el) { el.textContent = format(0, parseInt(el.dataset.decimals || "0", 10)); });
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        if (entry.target.matches("[data-count]")) run(entry.target);
        else entry.target.classList.add("is-in");
      });
    }, { threshold: 0.35 });
    counters.forEach(function (el) { io.observe(el); });
    charts.forEach(function (el) { io.observe(el); });
  } catch (error) {
    document.documentElement.classList.remove("js-chart");
    counters.forEach(function (el) {
      el.textContent = format(parseFloat(el.dataset.count), parseInt(el.dataset.decimals || "0", 10));
    });
  }
})();
