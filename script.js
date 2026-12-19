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
