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

document.querySelectorAll("#bookingForm, #heroBookingForm").forEach((bookingForm) => {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;
    const formData = new FormData(bookingForm);
    const message = [
      "Hello, I want to request a kitchen appliance service.",
      "",
      "Name: " + formData.get("name"),
      "Mobile: " + formData.get("phone"),
      "Service: " + formData.get("service"),
      "Area: " + formData.get("area")
    ].join("\n");
    const whatsappUrl = "https://wa.me/918920372905?text=" + encodeURIComponent(message);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Progressive Web App install prompt (the visitor must approve installation).
let deferredInstallPrompt = null;
const installPopup = document.getElementById("installPopup");
const installAppButton = document.getElementById("installAppButton");
const closeInstallPopup = document.getElementById("closeInstallPopup");
let installPopupDismissed = false;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installAppButton) installAppButton.textContent = "Install";
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  if (installPopup) installPopup.hidden = true;
});

if (installPopup) {
  window.setTimeout(() => {
    const alreadyInstalled = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    if (!alreadyInstalled && !installPopupDismissed) installPopup.hidden = false;
  }, 3000);
}

if (installAppButton) {
  installAppButton.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (installPopup) installPopup.hidden = true;
      return;
    }
    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    window.alert(isIOS ? "Safari mein Share button tap karein, phir Add to Home Screen chunein." : "Is browser mein abhi direct install prompt available nahi hai. Browser menu (⋮) kholkar Install app ya Add to Home Screen chunein.");
  });
}

if (closeInstallPopup) {
  closeInstallPopup.addEventListener("click", () => {
    installPopupDismissed = true;
    installPopup.hidden = true;
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch((error) => console.warn("App offline support could not be enabled:", error));
  });
}


// Let visitors enable the MP4 video's original sound with one tap.
// Browsers block autoplay with sound, so the video starts muted.
const heroBackgroundVideo = document.getElementById("heroBackgroundVideo");
const videoSoundToggle = document.getElementById("videoSoundToggle");
if (heroBackgroundVideo && videoSoundToggle) {
  videoSoundToggle.addEventListener("click", async () => {
    heroBackgroundVideo.muted = !heroBackgroundVideo.muted;
    if (!heroBackgroundVideo.muted) {
      try { await heroBackgroundVideo.play(); } catch (error) { heroBackgroundVideo.muted = true; }
    }
    const soundIsOn = !heroBackgroundVideo.muted;
    videoSoundToggle.textContent = soundIsOn ? "🔊 Sound off" : "🔇 Sound on";
    videoSoundToggle.setAttribute("aria-pressed", String(soundIsOn));
  });
}
