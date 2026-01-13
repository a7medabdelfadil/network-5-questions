const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    cards.forEach((c) => c.classList.remove("selected"));
    cards[i].classList.add("selected");
  });
});
