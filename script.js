// Delay-based reveal animation
window.addEventListener("load", () => {
  document.querySelectorAll(".animate").forEach((el, i) => {
    el.style.animationDelay = `${i * 0.2}s`;
  });
});
