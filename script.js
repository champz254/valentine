// ===== GET ELEMENTS =====
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const container = document.getElementById("container");
const loveScreen = document.getElementById("loveScreen");

// ===== NO BUTTON RUNS AWAY =====
noBtn.addEventListener("mouseover", moveButton);   // Desktop
noBtn.addEventListener("touchstart", moveButton); // Mobile

function moveButton() {
  const maxX = container.clientWidth - noBtn.clientWidth;
  const maxY = container.clientHeight - noBtn.clientHeight;

  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * maxX + "px";
  noBtn.style.top = Math.random() * maxY + "px";
}

// ===== YES BUTTON: TEDDY + CONFETTI + SOUND =====
yesBtn.addEventListener("click", () => {
  // Hide question card
  container.style.display = "none";

  // Show love screen
  loveScreen.style.display = "block";

  // Play sound (user interaction → mobile-safe)
  const audio = new Audio("pop.mp3");
  audio.play();

  // Confetti
  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 3000);
  }
});
