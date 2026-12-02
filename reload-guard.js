(function () {
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }

  const navigationEntries = window.performance &&
    typeof window.performance.getEntriesByType === "function"
    ? window.performance.getEntriesByType("navigation")
    : [];
  const isReload = navigationEntries.length
    ? navigationEntries[0].type === "reload"
    : Boolean(window.performance && window.performance.navigation &&
      window.performance.navigation.type === 1);

  if (!isReload) return;

  const fileName = window.location.pathname.split("/").pop().toLowerCase();
  if (fileName && fileName !== "index.html") {
    window.location.replace("index.html");
    return;
  }

  const scrollToTop = function () {
    window.scrollTo(0, 0);
  };
  window.addEventListener("load", scrollToTop, { once: true });
  window.addEventListener("pageshow", scrollToTop, { once: true });
})();
