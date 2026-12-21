const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();


// Start the background video reliably. Modern browsers block audible autoplay;
// the visitor can enable sound with the always-visible control after interacting.
const heroBackgroundVideo = document.getElementById("heroBackgroundVideo");
const videoSoundToggle = document.getElementById("videoSoundToggle");

if (heroBackgroundVideo && videoSoundToggle) {
  const updateSoundControl = () => {
    const soundIsOn = !heroBackgroundVideo.muted;
    videoSoundToggle.textContent = soundIsOn ? "🔊 Sound off" : "🔊 Sound on";
    videoSoundToggle.setAttribute("aria-pressed", String(soundIsOn));
    videoSoundToggle.setAttribute("aria-label", soundIsOn ? "Turn video sound off" : "Turn video sound on");
  };

  // Attempt audible autoplay once; if the browser blocks it, keep the video playing muted.
  const startHeroVideo = async () => {
    heroBackgroundVideo.muted = false;
    try {
      await heroBackgroundVideo.play();
    } catch (error) {
      heroBackgroundVideo.muted = true;
      try { await heroBackgroundVideo.play(); } catch (playError) {
        videoSoundToggle.textContent = "▶ Play video";
      }
    }
    updateSoundControl();
  };

  videoSoundToggle.addEventListener("click", async () => {
    if (heroBackgroundVideo.paused) {
      try { await heroBackgroundVideo.play(); } catch (error) {}
    }
    heroBackgroundVideo.muted = !heroBackgroundVideo.muted;
    try {
      if (!heroBackgroundVideo.paused) await heroBackgroundVideo.play();
    } catch (error) {
      heroBackgroundVideo.muted = true;
    }
    updateSoundControl();
  });

  heroBackgroundVideo.addEventListener("volumechange", updateSoundControl);
  startHeroVideo();
}


// Permanently remove any legacy app-install banner that may be restored by an old
// cached page or script. This website is a normal website, not an installable app.
(function removeLegacyInstallBanner() {
  const removeMatchingBanner = (root) => {
    if (!root || !root.querySelectorAll) return;
    const nodes = root.querySelectorAll("body *");
    for (const node of nodes) {
      if (node.children.length > 5) continue;
      const text = (node.innerText || node.textContent || "").replace(/\\s+/g, " ").trim().toLowerCase();
      if (text.includes("install our app for quick service booking")) {
        const banner = node.closest("[class*='install'], [id*='install'], [class*='app-prompt'], [class*='app-banner']") || node.parentElement;
        if (banner && banner !== document.body) banner.remove();
      }
    }
  };

  const clean = () => removeMatchingBanner(document);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", clean, { once: true });
  } else {
    clean();
  }
  const observer = new MutationObserver(() => clean());
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.setTimeout(() => observer.disconnect(), 15000);
})();

// Remove any obsolete service worker or cached app shell left by the former install flow.
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((registration) => registration.unregister());
  }).catch(() => {});
}
