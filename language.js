(() => {
  const language = document.documentElement.lang;
  const url = new URL(window.location.href);
  const choice = url.searchParams.get("lang");
  const key = "daily-motion-language";

  if (choice === language) {
    try {
      localStorage.setItem(key, language);
    } catch {
      // The language links still work when browser storage is unavailable.
    }
    return;
  }

  if (language !== "en") return;

  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // Use the browser preference when saved settings are unavailable.
  }

  const preferred = navigator.languages?.[0] || navigator.language || "";
  if (saved === "ja" || (saved !== "en" && /^ja(?:-|$)/i.test(preferred))) {
    const alternate = document.querySelector('link[rel="alternate"][hreflang="ja"]');
    const target = new URL(alternate.href);
    target.search = url.search;
    target.hash = url.hash;
    window.location.replace(target.href);
  }
})();
