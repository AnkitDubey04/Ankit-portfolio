// DARK MODE
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("dark");
};

// TYPING EFFECT
const words = ["Ankit Dubey", "Supply Chain & Data Insights Associate | Argus Project ", ];
let i = 0;

setInterval(() => {
  document.getElementById("typing").innerText = words[i];
  i = (i + 1) % words.length;
}, 2000);

// SCROLL ANIMATION
ScrollReveal().reveal('.card, .box', {
  delay: 200,
  distance: '50px',
  origin: 'bottom',
  duration: 800
});