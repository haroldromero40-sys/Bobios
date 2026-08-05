// Fecha en que comenzaron su relación
const startDate = new Date("2026-03-04T00:16:00"); // cámbiala por la tuya

function updateCounter() {
  const now = new Date();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("counter").textContent =
    `Los mejores ${days} días, ${hours} horas, ${minutes} minutos y ${seconds} segundos contigo 💞`;
}

setInterval(updateCounter, 1000);
updateCounter();
window.addEventListener("load", () => {
  const music = document.getElementById("bg-music");
  music.muted = false;   // activa el sonido después de cargar
  music.volume = 0.4;    // volumen inicial (40%)
});
window.addEventListener("load", () => {
  const music = document.getElementById("bg-music");
  music.volume = 0.4; // volumen inicial
  music.muted = false; // activa el sonido después de cargar
});

// Si el navegador bloquea el autoplay, lo activamos al primer clic
document.addEventListener("click", () => {
  const music = document.getElementById("bg-music");
  if (music.paused) {
    music.play();
  }
});

