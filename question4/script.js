const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn, i) => { // 0 1 2
  btn.addEventListener("click", () => {
    cards.forEach((c) => c.classList.remove("selected"));
    cards[i].classList.add("selected");
  });
});
