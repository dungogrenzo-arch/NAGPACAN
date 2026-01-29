document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector(".card");
  card.style.opacity = "0";
  card.style.transform = "translateY(16px)";
  setTimeout(() => {
    card.style.transition = "all 480ms ease";
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  }, 80);
});
