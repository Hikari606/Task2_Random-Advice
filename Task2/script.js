const button = document.getElementById("getAdvice");
const adviceText = document.getElementById("advice");
const effectsContainer = document.getElementById("effects");

async function getAdvice() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice?timestamp=" + new Date().getTime());
    const data = await response.json();
    adviceText.textContent = `"${data.slip.advice}"`;
    createStars();
  } catch (error) {
    adviceText.textContent = "Oops! Couldn't fetch advice.";
  }
}
function createStars() {
  effectsContainer.innerHTML = ""; 

  for (let i = 0; i < 10; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    const size = Math.random() * 6 + 4;
    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.top = Math.random() * window.innerHeight + "px";

    const colors = ["#c1e46eff", "#e11980ff", "#1fc59eff","#a8d24dff"];
    star.style.background = colors[Math.floor(Math.random() * colors.length)];

    const duration = Math.random() * 5 + 5;
    star.style.animationDuration = duration + "s";

    effectsContainer.appendChild(star);
  }
}
button.addEventListener("click", getAdvice);
