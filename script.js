const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", () => {
  surpriseMessage.classList.add("show");
  surpriseBtn.textContent = "Yana bir bor o‘qi ♡";
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion) {
  const symbols = ["✿", "❀", "♡"];
  function makePetal() {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (12 + Math.random() * 14) + "px";
    petal.style.animationDuration = (7 + Math.random() * 6) + "s";
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 14000);
  }
  setInterval(makePetal, 1100);
}