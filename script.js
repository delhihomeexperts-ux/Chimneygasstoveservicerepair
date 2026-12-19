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

// Remove any service worker/cache left by the old installable-app version.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.getRegistrations()
      .then((registrations) => Promise.all(registrations.map((registration) => registration.unregister())))
      .catch(() => {});
    if ("caches" in window) {
      caches.keys().then((keys) => Promise.all(keys.map((key) => caches.delete(key)))).catch(() => {});
    }
  });
}
